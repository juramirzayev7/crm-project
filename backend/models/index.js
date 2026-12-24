const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const Course = require("./course.model")(sequelize, Sequelize.DataTypes);
const Teacher = require("./teacher.model")(sequelize, Sequelize.DataTypes);
const Group = require("./group.model")(sequelize, Sequelize.DataTypes);
const Student = require("./student.model")(sequelize, Sequelize.DataTypes);
const Lead = require("./lead.model")(sequelize, Sequelize.DataTypes);
const Attendance = require("./attendance.model")(
  sequelize,
  Sequelize.DataTypes,
);
const Payment = require("./payment.model")(sequelize, Sequelize.DataTypes);
const User = require("./user.model")(sequelize, Sequelize.DataTypes);

// Model connection
[Course, Teacher, Group, Student, Lead, Attendance, Payment, User].forEach(
  (model) => {
    if (typeof model.associate === "function") {
      model.associate(sequelize.models);
    }
  },
);

module.exports = {
  Course,
  Teacher,
  Group,
  Student,
  Lead,
  Attendance,
  Payment,
  User,
  sequelize,
};
