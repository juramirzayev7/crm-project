const Joi = require("joi");

const validateStudent = (student) => {
  const schema = Joi.object({
    full_name: Joi.string().min(3).required(),
    phone: Joi.string().min(7).required(),
    group_id: Joi.number().integer().positive().required(),
    balance: Joi.number().required(),
    status: Joi.string()
      .valid("Faol", "Qarzdor", "Ta'tilda", "Bitirgan")
      .required(),
  });

  return schema.validate(student);
};

module.exports = { validateStudent };
