const { Teacher } = require("../models");
const { validateTeacher } = require("../validations/teacherValidation");
const { Op } = require("sequelize");

exports.createTeacher = async (req, res) => {
  const { error } = validateTeacher(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const teacher = await Teacher.create(req.body);
    res.status(201).send(teacher);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getTeachers = async (req, res) => {
  try {
    const { search, specialty } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { full_name: { [Op.iLike]: `%${search}%` } },
        { phone: { [Op.iLike]: `%${search}%` } },
        { specialty: { [Op.iLike]: `%${search}%` } },
      ];
    }

    if (specialty) where.specialty = specialty;

    const teachers = await Teacher.findAll({
      where,
      order: [["createdAt", "DESC"]],
    });
    res.status(200).send(teachers);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getTeacherById = async (req, res) => {
  try {
    const teacher = await Teacher.findByPk(req.params.id);
    if (!teacher)
      return res.status(404).send({ error: "O'qituvchi topilmadi" });
    res.status(200).send(teacher);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.updateTeacher = async (req, res) => {
  const { error } = validateTeacher(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const teacher = await Teacher.findByPk(req.params.id);
    if (!teacher)
      return res.status(404).send({ error: "O'qituvchi topilmadi" });

    await teacher.update(req.body);
    res.status(200).send(teacher);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.deleteTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findByPk(req.params.id);
    if (!teacher)
      return res.status(404).send({ error: "O'qituvchi topilmadi" });

    const teacherData = teacher.toJSON();
    await teacher.destroy();
    res.status(200).send(teacherData);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.searchTeachers = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).send({ error: "Query parameter is required" });
    }

    const teachers = await Teacher.findAll({
      where: {
        [Op.or]: [
          { full_name: { [Op.iLike]: `%${query}%` } },
          { phone: { [Op.iLike]: `%${query}%` } },
          { specialty: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(teachers);
  } catch (error) {
    res.status(500).send(error);
  }
};
