const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Videojuego = sequelize.define('Videojuego', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  titulo: { type: DataTypes.STRING(150), allowNull: false },
  precio: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  plataforma: { type: DataTypes.STRING(50), allowNull: false },
  stock: { type: DataTypes.INTEGER, allowNull: false },
  genero: { type: DataTypes.STRING(50), allowNull: false },
  descripcion: { type: DataTypes.TEXT, allowNull: true }
}, {
  tableName: 'videos',
  timestamps: false
});

module.exports = Videojuego;