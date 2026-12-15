const Joi = require("joi");

const validatePayment = (payment) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().positive().required(),
    group_id: Joi.number().integer().positive().required(),
    amount: Joi.number().min(0).required(),
    payment_type: Joi.string().min(1).required(),
    note: Joi.string().allow("", null).optional(),
    date: Joi.date().required(),
  });

  return schema.validate(payment);
};

module.exports = { validatePayment };
