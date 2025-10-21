require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./db') // ✅ archivo actual en la misma carpeta
const Usuario = require('./usuario')
const app = express();
app.use(express.json());
app.use(cors());

console.log("🔍 DATABASE_URL:", process.env.DATABASE_URL);

sequelize.authenticate()
  .then(() => console.log("✅ ¡Conectado a PostgreSQL!"))
  .catch(err => console.error("❌ Error de conexión:", err));

sequelize.sync()
  .then(() => console.log("✅ Modelos sincronizados: ¡Tablas creadas/verificadas!"))
  .catch(err => console.error("❌ Error al sincronizar modelos:", err));

// ✅ Ruta raíz
app.get('/', async (req, res) => {
  console.log("Conectado correctamente");
  res.send("¡Funcionaaaaaaaa!");
});

// ✅ Obtener todos los usuarios
app.get('/Usuario', async (req, res) => {
  try {
    const usuarios = await Usuario.findAll(); 
    res.json(usuarios); 
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    res.status(500).json({ error: "Error al consultar la base de datos" });
  }
});

// ✅ Crear un nuevo usuario
app.post('/Usuario', async (req, res) => {
  try {
    const { name, pass } = req.body;
    if (!name || !pass) {
      return res.status(400).json({ error: "Faltan campos obligatorios: 'name' y 'pass'" });
    }

    const nuevoUsuario = await Usuario.create({
      name: name,
      pass: pass
    });

    res.status(201).json(nuevoUsuario);
  } catch (error) {
    console.error("Error al crear el usuario:", error);
    res.status(500).json({ error: "Error al intentar registrar el usuario en la base de datos." });
  }
});

// ✅ Puerto del servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
