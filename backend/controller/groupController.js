const { Group, Course, Teacher } = require("../models");
const { validateGroup } = require("../validations/groupValidation");
const { Op } = require("sequelize");

const include = [
  { model: Course, as: "course" },
  { model: Teacher, as: "teacher" },
];

exports.createGroup = async (req, res) => {
  const { error } = validateGroup(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const course = await Course.findByPk(req.body.course_id);
    if (!course) return res.status(404).json({ error: "Kurs topilmadi" });

    const teacher = await Teacher.findByPk(req.body.teacher_id);
    if (!teacher)
      return res.status(404).json({ error: "O'qituvchi topilmadi" });

    const createdGroup = await Group.create(req.body);
    const group = await Group.findByPk(createdGroup.id, { include });
    res.status(201).send(group);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getGroups = async (req, res) => {
  try {
    const { search, course_id, teacher_id } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { days: { [Op.iLike]: `%${search}%` } },
        { time: { [Op.iLike]: `%${search}%` } },
        { "$course.title$": { [Op.iLike]: `%${search}%` } },
        { "$teacher.full_name$": { [Op.iLike]: `%${search}%` } },
      ];
    }

    if (course_id) where.course_id = course_id;
    if (teacher_id) where.teacher_id = teacher_id;

    const groups = await Group.findAll({
      where,
      include,
      subQuery: false,
      order: [["createdAt", "DESC"]],
    });
    res.status(200).send(groups);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getGroupById = async (req, res) => {
  try {
    const group = await Group.findByPk(req.params.id, { include });
    if (!group) return res.status(404).send({ error: "Guruh topilmadi" });
    res.status(200).send(group);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.updateGroup = async (req, res) => {
  const { error } = validateGroup(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const group = await Group.findByPk(req.params.id);
    if (!group) return res.status(404).send({ error: "Guruh topilmadi" });

    const course = await Course.findByPk(req.body.course_id);
    if (!course) return res.status(404).json({ error: "Kurs topilmadi" });

    const teacher = await Teacher.findByPk(req.body.teacher_id);
    if (!teacher)
      return res.status(404).json({ error: "O'qituvchi topilmadi" });

    await group.update(req.body);
    const updatedGroup = await Group.findByPk(group.id, { include });
    res.status(200).send(updatedGroup);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.deleteGroup = async (req, res) => {
  try {
    const group = await Group.findByPk(req.params.id);
    if (!group) return res.status(404).send({ error: "Guruh topilmadi" });

    const groupData = group.toJSON();
    await group.destroy();
    res.status(200).send(groupData);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.searchGroups = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).send({ error: "Query parameter is required" });
    }

    const groups = await Group.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { days: { [Op.iLike]: `%${query}%` } },
          { time: { [Op.iLike]: `%${query}%` } },
          { "$course.title$": { [Op.iLike]: `%${query}%` } },
          { "$teacher.full_name$": { [Op.iLike]: `%${query}%` } },
        ],
      },
      include,
      subQuery: false,
    });
    res.status(200).send(groups);
  } catch (error) {
    res.status(500).send(error);
  }
};
