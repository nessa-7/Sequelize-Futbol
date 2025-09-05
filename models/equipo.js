'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Equipo extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Equipo.hasMany(models.Jugador, { foreignKey: 'equipoId' })
      
      Equipo.hasMany(models.Partido, { foreignKey: 'equipoLocalId', as: 'PartidosLocal' })
      Equipo.hasMany(models.Partido, { foreignKey: 'equipoVisitanteId', as: 'PartidosVisitante' })
        }
  }
  Equipo.init({
    nombre: DataTypes.STRING,
    ciudad: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Equipo',
    tableName: 'Equipo'
  });
  return Equipo;
};