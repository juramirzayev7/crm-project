const { Lead } = require("../models");
const { validateLead } = require("../validations/leadValidation");
const { Op } = require("sequelize");

exports.createLead = async (req, res) => {
  const { error } = validateLead(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const lead = await Lead.create(req.body);
    res.status(201).send(lead);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getLeads = async (req, res) => {
  try {
    const { search, status } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { full_name: { [Op.iLike]: `%${search}%` } },
        { phone: { [Op.iLike]: `%${search}%` } },
        { course_name: { [Op.iLike]: `%${search}%` } },
        { status: { [Op.iLike]: `%${search}%` } },
      ];
    }

    if (status) where.status = status;

    const leads = await Lead.findAll({
      where,
      order: [["createdAt", "DESC"]],
    });
    res.status(200).send(leads);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) return res.status(404).send({ error: "Lid topilmadi" });
    res.status(200).send(lead);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.updateLead = async (req, res) => {
  const { error } = validateLead(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) return res.status(404).send({ error: "Lid topilmadi" });

    await lead.update(req.body);
    res.status(200).send(lead);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) return res.status(404).send({ error: "Lid topilmadi" });

    const leadData = lead.toJSON();
    await lead.destroy();
    res.status(200).send(leadData);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.searchLeads = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).send({ error: "Query parameter is required" });
    }

    const leads = await Lead.findAll({
      where: {
        [Op.or]: [
          { full_name: { [Op.iLike]: `%${query}%` } },
          { phone: { [Op.iLike]: `%${query}%` } },
          { course_name: { [Op.iLike]: `%${query}%` } },
          { status: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(leads);
  } catch (error) {
    res.status(500).send(error);
  }
};
