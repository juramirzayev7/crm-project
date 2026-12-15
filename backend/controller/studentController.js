const { Student, Group, Course, Teacher } = require("../models");
const { validateStudent } = require("../validations/studentValidation");
const { Op } = require("sequelize");

const include = [
  {
    model: Group,
    as: "group",
    include: [
      { model: Course, as: "course" },
      { model: Teacher, as: "teacher" },
    ],
  },
];

exports.createStudent = async (req, res) => {
  const { error } = validateStudent(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const group = await Group.findByPk(req.body.group_id);
    if (!group) return res.status(404).json({ error: "Guruh topilmadi" });

    const createdStudent = await Student.create(req.body);
    const student = await Student.findByPk(createdStudent.id, { include });
    res.status(201).send(student);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getStudents = async (req, res) => {
  try {
    const { search, status, group_id } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { full_name: { [Op.iLike]: `%${search}%` } },
        { phone: { [Op.iLike]: `%${search}%` } },
        { status: { [Op.iLike]: `%${search}%` } },
        { "$group.name$": { [Op.iLike]: `%${search}%` } },
      ];
    }

    if (status) where.status = status;
    if (group_id) where.group_id = group_id;

    const students = await Student.findAll({
      where,
      include,
      subQuery: false,
      order: [["createdAt", "DESC"]],
    });
    res.status(200).send(students);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id, { include });
    if (!student) return res.status(404).send({ error: "O'quvchi topilmadi" });
    res.status(200).send(student);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.updateStudent = async (req, res) => {
  const { error } = validateStudent(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).send({ error: "O'quvchi topilmadi" });

    const group = await Group.findByPk(req.body.group_id);
    if (!group) return res.status(404).json({ error: "Guruh topilmadi" });

    await student.update(req.body);
    const updatedStudent = await Student.findByPk(student.id, { include });
    res.status(200).send(updatedStudent);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).send({ error: "O'quvchi topilmadi" });

    const studentData = student.toJSON();
    await student.destroy();
    res.status(200).send(studentData);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.searchStudents = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).send({ error: "Query parameter is required" });
    }

    const students = await Student.findAll({
      where: {
        [Op.or]: [
          { full_name: { [Op.iLike]: `%${query}%` } },
          { phone: { [Op.iLike]: `%${query}%` } },
          { status: { [Op.iLike]: `%${query}%` } },
          { "$group.name$": { [Op.iLike]: `%${query}%` } },
        ],
      },
      include,
      subQuery: false,
    });
    res.status(200).send(students);
  } catch (error) {
    res.status(500).send(error);
  }
};
