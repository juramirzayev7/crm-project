module.exports = (sequelize, DataTypes) => {
  const Group = sequelize.define(
    "Group",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      name: { type: DataTypes.STRING, allowNull: false },
      course_id: { type: DataTypes.INTEGER, allowNull: false },
      teacher_id: { type: DataTypes.INTEGER, allowNull: false },
      days: { type: DataTypes.STRING, allowNull: true },
      time: { type: DataTypes.STRING, allowNull: true },
    },
    { tableName: "groups" },
  );

  Group.associate = (models) => {
    Group.belongsTo(models.Course, { foreignKey: "course_id", as: "course" });
    Group.belongsTo(models.Teacher, {
      foreignKey: "teacher_id",
      as: "teacher",
    });
    Group.hasMany(models.Student, { foreignKey: "group_id", as: "students" });
    Group.hasMany(models.Attendance, {
      foreignKey: "group_id",
      as: "attendances",
    });
    Group.hasMany(models.Payment, { foreignKey: "group_id", as: "payments" });
  };

  return Group;
};
