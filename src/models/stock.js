module.exports = (sequelize, DataTypes) => {
  const Stock = sequelize.define('Stock', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    product_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0, // No negative stock rule
      },
    },
    location: {
      type: DataTypes.STRING, // e.g., "Prateleira A, Corredor 1"
      allowNull: true,
    },
    last_update: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'stocks',
  });

  Stock.associate = (models) => {
    Stock.belongsTo(models.Product, { foreignKey: 'product_id', as: 'product' });
  };

  return Stock;
};
