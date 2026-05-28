module.exports = (sequelize, DataTypes) => {
  const Printer = sequelize.define('Printer', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    brand: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    model: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    serial_number: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    department: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('OPERACIONAL', 'MANUTENCAO', 'INATIVO'),
      defaultValue: 'OPERACIONAL',
    },
  }, {
    tableName: 'printers',
  });

  Printer.associate = (models) => {
    Printer.belongsToMany(models.Product, {
      through: 'printer_products',
      foreignKey: 'printer_id',
      otherKey: 'product_id',
      as: 'compatible_products'
    });
    Printer.hasMany(models.Movement, { foreignKey: 'printer_id', as: 'movements' });
  };

  return Printer;
};
