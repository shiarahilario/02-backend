const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const Usuario = sequelize.define('usuario', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  pass: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'usuario', // coincide con la tabla en PostgreSQL
  timestamps: false
});

module.exports = Usuario;
