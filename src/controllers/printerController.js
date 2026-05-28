const printerRepository = require('../repositories/printerRepository');

class PrinterController {
  async getAll(req, res, next) {
    try {
      const { page, limit } = req.query;
      const printers = await printerRepository.findAll(parseInt(page) || 1, parseInt(limit) || 10);
      res.status(200).json({
        success: true,
        data: printers.rows,
        meta: { total: printers.count, page, limit }
      });
    } catch (error) {
      next(error);
    }
  }

  async getOne(req, res, next) {
    try {
      const printer = await printerRepository.findById(req.params.id);
      if (!printer) return res.status(404).json({ success: false, message: 'Printer not found' });
      res.status(200).json({ success: true, data: printer });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const printer = await printerRepository.create(req.body);
      res.status(201).json({ success: true, data: printer });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const printer = await printerRepository.update(req.params.id, req.body);
      if (!printer) return res.status(404).json({ success: false, message: 'Printer not found' });
      res.status(200).json({ success: true, data: printer });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const printer = await printerRepository.delete(req.params.id);
      if (!printer) return res.status(404).json({ success: false, message: 'Printer not found' });
      res.status(200).json({ success: true, message: 'Printer deleted' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new PrinterController();
