module.exports = (sequelize, DataTypes) => {
  const Student = sequelize.define(
    "Student",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      full_name: { type: DataTypes.STRING, allowNull: false },
      phone: { type: DataTypes.STRING, allowNull: false },
      group_id: { type: DataTypes.INTEGER, allowNull: false },
      balance: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        defaultValue: 0,
      },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "Faol",
      },
    },
    { tableName: "students" },
  );

  Student.associate = (models) => {
    Student.belongsTo(models.Group, { foreignKey: "group_id", as: "group" });
    Student.hasMany(models.Attendance, {
      foreignKey: "student_id",
      as: "attendances",
    });
    Student.hasMany(models.Payment, {
      foreignKey: "student_id",
      as: "payments",
    });
  };

  return Student;
};
