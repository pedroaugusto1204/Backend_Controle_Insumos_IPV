const { Printer } = require('../models');

class PrinterRepository {
  async findById(id) {
    return await Printer.findByPk(id);
  }

  async create(printerData) {
    return await Printer.create(printerData);
  }

  async update(id, updateData) {
    const printer = await Printer.findByPk(id);
    if (!printer) return null;
    return await printer.update(updateData);
  }

  async delete(id) {
    const printer = await Printer.findByPk(id);
    if (!printer) return null;
    return await printer.destroy();
  }

  async findAll(page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    return await Printer.findAndCountAll({
      limit,
      offset,
      order: [['created_at', 'DESC']]
    });
  }
}

module.exports = new PrinterRepository();
