const User = require('../models/User');

exports.create = data => User.create(data);
exports.findAll = () => User.findAll();
exports.findById = id => User.findByPk(id);
exports.update = (id, data) => User.update(data, { where: { id } });
exports.delete = id => User.destroy({ where: { id } });