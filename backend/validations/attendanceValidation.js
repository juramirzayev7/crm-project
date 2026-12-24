const Joi = require("joi");

const validateAttendance = (attendance) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().positive().required(),
    group_id: Joi.number().integer().positive().required(),
    date: Joi.date().required(),
    status: Joi.string()
      .valid("Keldi", "Kelmadi", "Kechikdi", "Sababli")
      .required(),
  });

  return schema.validate(attendance);
};

module.exports = { validateAttendance };
