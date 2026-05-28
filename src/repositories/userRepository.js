const { User } = require('../models');

class UserRepository {
  async findByEmail(email) {
    return await User.findOne({ where: { email } });
  }

  async findById(id) {
    return await User.findByPk(id, {
      attributes: { exclude: ['password'] }
    });
  }

  async create(userData) {
    return await User.create(userData);
  }

  async update(id, updateData) {
    const user = await User.findByPk(id);
    if (!user) return null;
    return await user.update(updateData);
  }

  async delete(id) {
    const user = await User.findByPk(id);
    if (!user) return null;
    return await user.destroy(); // Soft delete because of paranoid: true
  }

  async findAll(page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    return await User.findAndCountAll({
      limit,
      offset,
      attributes: { exclude: ['password'] },
      order: [['created_at', 'DESC']]
    });
  }
}

module.exports = new UserRepository();
