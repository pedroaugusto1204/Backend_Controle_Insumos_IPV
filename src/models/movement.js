module.exports = (sequelize, DataTypes) => {
  const Movement = sequelize.define('Movement', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    product_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    printer_id: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    type: {
      type: DataTypes.ENUM('ENTRADA', 'SAIDA', 'TRANSFERENCIA', 'AJUSTE'),
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    reason: {
      type: DataTypes.STRING,
      allowNull: false, // "Compra", "Uso em impressora", "Descarte", etc.
    },
    department: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  }, {
    tableName: 'movements',
  });

  Movement.associate = (models) => {
    Movement.belongsTo(models.Product, { foreignKey: 'product_id', as: 'product' });
    Movement.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' });
    Movement.belongsTo(models.Printer, { foreignKey: 'printer_id', as: 'printer' });
  };

  return Movement;
};
