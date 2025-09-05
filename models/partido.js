'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Partido extends Model {
    static associate(models) {
      Partido.belongsTo(models.Campeonato, { foreignKey: 'campeonatoId' });

      Partido.belongsTo(models.Equipo, { foreignKey: 'equipoLocalId'});
      Partido.belongsTo(models.Equipo, { foreignKey: 'equipoVisitanteId'});
    }
  }

  Partido.init({
    campeonatoId: DataTypes.INTEGER,
    equipoLocalId: DataTypes.INTEGER,
    equipoVisitanteId: DataTypes.INTEGER,
    fecha: DataTypes.DATE,
    resultado: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Partido',
    tableName: 'Partido'
  });

  return Partido;
};