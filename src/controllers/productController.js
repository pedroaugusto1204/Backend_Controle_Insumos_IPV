const productRepository = require('../repositories/productRepository');

class ProductController {
  async getAll(req, res, next) {
    try {
      const { page, limit, type, brand, query } = req.query;
      const products = await productRepository.findAll({ 
        page: parseInt(page) || 1, 
        limit: parseInt(limit) || 10,
        type, 
        brand, 
        query 
      });
      res.status(200).json({
        success: true,
        data: products.rows,
        meta: {
          total: products.count,
          page: parseInt(page) || 1,
          limit: parseInt(limit) || 10
        }
      });
    } catch (error) {
      next(error);
    }
  }

  async getOne(req, res, next) {
    try {
      const product = await productRepository.findById(req.params.id);
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      res.status(200).json({ success: true, data: product });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const product = await productRepository.create(req.body);
      res.status(201).json({ success: true, data: product });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const product = await productRepository.update(req.params.id, req.body);
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      res.status(200).json({ success: true, data: product });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const product = await productRepository.delete(req.params.id);
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      res.status(200).json({ success: true, message: 'Product deleted' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ProductController();
