const Joi = require("joi");

const validateLead = (lead) => {
  const schema = Joi.object({
    full_name: Joi.string().min(3).required(),
    phone: Joi.string().min(7).required(),
    course_name: Joi.string().allow("", null).optional(),
    status: Joi.string()
      .valid("Yangi", "Bog'lanildi", "Sotuvga aylantirildi", "Rad etildi")
      .required(),
  });

  return schema.validate(lead);
};

module.exports = { validateLead };
