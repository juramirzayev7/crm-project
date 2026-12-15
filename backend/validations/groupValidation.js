const Joi = require("joi");

const validateGroup = (group) => {
  const schema = Joi.object({
    name: Joi.string().min(1).required(),
    course_id: Joi.number().integer().positive().required(),
    teacher_id: Joi.number().integer().positive().required(),
    days: Joi.string().allow("", null).optional(),
    time: Joi.string().allow("", null).optional(),
  });

  return schema.validate(group);
};

module.exports = { validateGroup };
