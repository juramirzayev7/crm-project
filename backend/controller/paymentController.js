const { Payment, Student, Group } = require("../models");
const { validatePayment } = require("../validations/paymentValidation");
const { Op } = require("sequelize");

const include = [
  { model: Student, as: "student" },
  { model: Group, as: "group" },
];

exports.createPayment = async (req, res) => {
  const { error } = validatePayment(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const student = await Student.findByPk(req.body.student_id);
    if (!student) return res.status(404).json({ error: "O'quvchi topilmadi" });

    const group = await Group.findByPk(req.body.group_id);
    if (!group) return res.status(404).json({ error: "Guruh topilmadi" });

    const createdPayment = await Payment.create(req.body);
    const payment = await Payment.findByPk(createdPayment.id, { include });
    res.status(201).send(payment);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getPayments = async (req, res) => {
  try {
    const { search, student_id, group_id, payment_type } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { payment_type: { [Op.iLike]: `%${search}%` } },
        { note: { [Op.iLike]: `%${search}%` } },
        { "$student.full_name$": { [Op.iLike]: `%${search}%` } },
        { "$group.name$": { [Op.iLike]: `%${search}%` } },
      ];
    }

    if (student_id) where.student_id = student_id;
    if (group_id) where.group_id = group_id;
    if (payment_type) where.payment_type = payment_type;

    const payments = await Payment.findAll({
      where,
      include,
      subQuery: false,
      order: [["date", "DESC"]],
    });
    res.status(200).send(payments);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findByPk(req.params.id, { include });
    if (!payment) return res.status(404).send({ error: "To'lov topilmadi" });
    res.status(200).send(payment);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.updatePayment = async (req, res) => {
  const { error } = validatePayment(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const payment = await Payment.findByPk(req.params.id);
    if (!payment) return res.status(404).send({ error: "To'lov topilmadi" });

    const student = await Student.findByPk(req.body.student_id);
    if (!student) return res.status(404).json({ error: "O'quvchi topilmadi" });

    const group = await Group.findByPk(req.body.group_id);
    if (!group) return res.status(404).json({ error: "Guruh topilmadi" });

    await payment.update(req.body);
    const updatedPayment = await Payment.findByPk(payment.id, { include });
    res.status(200).send(updatedPayment);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByPk(req.params.id);
    if (!payment) return res.status(404).send({ error: "To'lov topilmadi" });

    const paymentData = payment.toJSON();
    await payment.destroy();
    res.status(200).send(paymentData);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.searchPayments = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).send({ error: "Query parameter is required" });
    }

    const payments = await Payment.findAll({
      where: {
        [Op.or]: [
          { payment_type: { [Op.iLike]: `%${query}%` } },
          { note: { [Op.iLike]: `%${query}%` } },
          { "$student.full_name$": { [Op.iLike]: `%${query}%` } },
          { "$group.name$": { [Op.iLike]: `%${query}%` } },
        ],
      },
      include,
      subQuery: false,
    });
    res.status(200).send(payments);
  } catch (error) {
    res.status(500).send(error);
  }
};
