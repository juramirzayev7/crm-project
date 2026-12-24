module.exports = (sequelize, DataTypes) => {
  const Attendance = sequelize.define(
    "Attendance",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      student_id: { type: DataTypes.INTEGER, allowNull: false },
      group_id: { type: DataTypes.INTEGER, allowNull: false },
      date: { type: DataTypes.DATEONLY, allowNull: false },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "Keldi",
      },
    },
    { tableName: "attendances" },
  );

  Attendance.associate = (models) => {
    Attendance.belongsTo(models.Student, {
      foreignKey: "student_id",
      as: "student",
    });
    Attendance.belongsTo(models.Group, { foreignKey: "group_id", as: "group" });
  };

  return Attendance;
};
