const Joi = require("joi");

const validateCourse = (course) => {
  const schema = Joi.object({
    title: Joi.string().min(2).required(),
    description: Joi.string().allow("", null).optional(),
    price: Joi.number().min(0).required(),
    duration_months: Joi.number().integer().min(1).required(),
  });

  return schema.validate(course);
};

module.exports = { validateCourse };
