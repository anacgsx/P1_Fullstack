const service = require('../services/userService');

exports.create = async (req, res) => {
  const user = await service.createUser(req.body);
  res.json(user);
};

exports.findAll = async (req, res) => {
  const users = await service.getUsers();
  res.json(users);
};