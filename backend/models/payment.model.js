module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define(
    "Payment",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      student_id: { type: DataTypes.INTEGER, allowNull: false },
      group_id: { type: DataTypes.INTEGER, allowNull: false },
      amount: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        defaultValue: 0,
      },
      payment_type: { type: DataTypes.STRING, allowNull: false },
      note: { type: DataTypes.STRING, allowNull: true },
      date: { type: DataTypes.DATEONLY, allowNull: false },
    },
    { tableName: "payments" },
  );

  Payment.associate = (models) => {
    Payment.belongsTo(models.Student, {
      foreignKey: "student_id",
      as: "student",
    });
    Payment.belongsTo(models.Group, { foreignKey: "group_id", as: "group" });
  };

  return Payment;
};
