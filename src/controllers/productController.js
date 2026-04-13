const service = require('../services/productService');

exports.create = async (req, res) => {
  const product = await service.createProduct(req.body);
  res.json(product);
};

exports.findAll = async (req, res) => {
  const products = await service.getProducts();
  res.json(products);
};