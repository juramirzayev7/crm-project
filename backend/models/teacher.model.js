module.exports = (sequelize, DataTypes) => {
  const Teacher = sequelize.define(
    "Teacher",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      full_name: { type: DataTypes.STRING, allowNull: false },
      phone: { type: DataTypes.STRING, allowNull: false },
      specialty: { type: DataTypes.STRING, allowNull: true },
      salary_percent: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
        defaultValue: 0,
      },
    },
    { tableName: "teachers" },
  );

  Teacher.associate = (models) => {
    Teacher.hasMany(models.Group, { foreignKey: "teacher_id", as: "groups" });
  };

  return Teacher;
};
