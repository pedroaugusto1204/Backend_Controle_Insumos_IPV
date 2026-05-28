const userRepository = require('../repositories/userRepository');
const jwt = require('jsonwebtoken');
require('dotenv').config();

class AuthService {
  async register(userData) {
    const existingUser = await userRepository.findByEmail(userData.email);
    if (existingUser) {
      const error = new Error('Email already in use');
      error.status = 400;
      throw error;
    }

    return await userRepository.create(userData);
  }

  async login(email, password) {
    const user = await userRepository.findByEmail(email);
    if (!user || !(await user.comparePassword(password))) {
      const error = new Error('Invalid email or password');
      error.status = 401;
      throw error;
    }

    if (!user.active) {
      const error = new Error('User account is disabled');
      error.status = 403;
      throw error;
    }

    const token = this.generateToken(user);
    
    // Return user without password
    const userResponse = user.toJSON();
    delete userResponse.password;

    return { user: userResponse, token };
  }

  generateToken(user) {
    return jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    );
  }
}

module.exports = new AuthService();
