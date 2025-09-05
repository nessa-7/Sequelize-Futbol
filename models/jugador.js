'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Jugador extends Model {

    static associate(models) {
      Jugador.belongsTo(models.Equipo, { foreignKey: 'equipoId' });
    }
  }

  Jugador.init({
    nombre: DataTypes.STRING,
    edad: DataTypes.INTEGER,
    equipoId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Jugador',
    tableName: 'Jugador'
  });

  return Jugador;
};