require('dotenv').config();

const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB-NOMBRE, process.env.DB-USER, process.env.DB-CLAVE, {
    // "prueba", "postgres", "shiara", {
    host: 'localhost',
    dialect: 'postgres'
  }
);
module.exports = sequelize;