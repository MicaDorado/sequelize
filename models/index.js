const sequelize = require('../config/database');
const Usuario = require('./usuario');
const Articulo = require('./articulo');


Usuario.hasMany(Articulo, { foreignKey: 'usuarioId' });
Articulo.belongsTo(Usuario, { foreignKey: 'usuarioId' });

module.exports = {
  sequelize,
  Usuario,
  Articulo
};
