module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define('Product', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    brand: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    model: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('TONER', 'CILINDRO'),
      allowNull: false,
    },
    color: {
      type: DataTypes.STRING,
      allowNull: true, // Only for Toners
    },
    compatibility_info: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    min_stock: {
      type: DataTypes.INTEGER,
      defaultValue: 5,
    },
    image_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    specifications: {
      type: DataTypes.JSONB, // Flexible specs
      defaultValue: {},
    },
  }, {
    tableName: 'products',
  });

  Product.associate = (models) => {
    Product.hasOne(models.Stock, { foreignKey: 'product_id', as: 'stock' });
    Product.hasMany(models.Movement, { foreignKey: 'product_id', as: 'movements' });
    Product.belongsToMany(models.Printer, {
      through: 'printer_products',
      foreignKey: 'product_id',
      otherKey: 'printer_id',
      as: 'printers'
    });
  };

  return Product;
};
