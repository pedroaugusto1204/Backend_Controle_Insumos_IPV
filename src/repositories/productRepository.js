const { Product, Stock } = require('../models');
const { Op } = require('sequelize');

class ProductRepository {
  async findById(id) {
    return await Product.findByPk(id, {
      include: [{ model: Stock, as: 'stock' }]
    });
  }

  async findByCode(code) {
    return await Product.findOne({ where: { code } });
  }

  async create(productData) {
    return await Product.create(productData);
  }

  async update(id, updateData) {
    const product = await Product.findByPk(id);
    if (!product) return null;
    return await product.update(updateData);
  }

  async delete(id) {
    const product = await Product.findByPk(id);
    if (!product) return null;
    return await product.destroy();
  }

  async findAll({ page = 1, limit = 10, type, brand, query }) {
    const offset = (page - 1) * limit;
    const where = {};
    
    if (type) where.type = type;
    if (brand) where.brand = brand;
    if (query) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${query}%` } },
        { model: { [Op.iLike]: `%${query}%` } },
        { code: { [Op.iLike]: `%${query}%` } }
      ];
    }

    return await Product.findAndCountAll({
      where,
      limit,
      offset,
      include: [{ model: Stock, as: 'stock' }],
      order: [['created_at', 'DESC']]
    });
  }
}

module.exports = new ProductRepository();
