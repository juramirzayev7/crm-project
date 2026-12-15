const Joi = require("joi");

const validateTeacher = (teacher) => {
  const schema = Joi.object({
    full_name: Joi.string().min(3).required(),
    phone: Joi.string().min(7).required(),
    specialty: Joi.string().allow("", null).optional(),
    salary_percent: Joi.number().min(0).max(100).required(),
  });

  return schema.validate(teacher);
};

module.exports = { validateTeacher };
