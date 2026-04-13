const repo = require('../repositories/productRepository');

exports.createProduct = data => repo.create(data);
exports.getProducts = () => repo.findAll();
exports.getProductById = id => repo.findById(id);
exports.updateProduct = (id, data) => repo.update(id, data);
exports.deleteProduct = id => repo.delete(id);