const { Attendance, Student, Group } = require("../models");
const { validateAttendance } = require("../validations/attendanceValidation");
const { Op } = require("sequelize");

const include = [
  { model: Student, as: "student" },
  { model: Group, as: "group" },
];


exports.createAttendance = async (req, res) => {
  const { error } = validateAttendance(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const student = await Student.findByPk(req.body.student_id);
    if (!student) return res.status(404).json({ error: "O'quvchi topilmadi" });

    const group = await Group.findByPk(req.body.group_id);
    if (!group) return res.status(404).json({ error: "Guruh topilmadi" });

    const createdAttendance = await Attendance.create(req.body);
    const attendance = await Attendance.findByPk(createdAttendance.id, {
      include,
    });
    res.status(201).send(attendance);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getAttendances = async (req, res) => {
  try {
    const { search, status, student_id, group_id, date } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { status: { [Op.iLike]: `%${search}%` } },
        { "$student.full_name$": { [Op.iLike]: `%${search}%` } },
        { "$group.name$": { [Op.iLike]: `%${search}%` } },
      ];
    }

    if (status) where.status = status;
    if (student_id) where.student_id = student_id;
    if (group_id) where.group_id = group_id;
    if (date) where.date = date;

    const attendances = await Attendance.findAll({
      where,
      include,
      subQuery: false,
      order: [["date", "DESC"]],
    });
    res.status(200).send(attendances);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getAttendanceById = async (req, res) => {
  try {
    const attendance = await Attendance.findByPk(req.params.id, { include });
    if (!attendance)
      return res.status(404).send({ error: "Davomat yozuvi topilmadi" });
    res.status(200).send(attendance);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.updateAttendance = async (req, res) => {
  const { error } = validateAttendance(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const attendance = await Attendance.findByPk(req.params.id);
    if (!attendance)
      return res.status(404).send({ error: "Davomat yozuvi topilmadi" });

    const student = await Student.findByPk(req.body.student_id);
    if (!student) return res.status(404).json({ error: "O'quvchi topilmadi" });

    const group = await Group.findByPk(req.body.group_id);
    if (!group) return res.status(404).json({ error: "Guruh topilmadi" });

    await attendance.update(req.body);
    const updatedAttendance = await Attendance.findByPk(attendance.id, {
      include,
    });
    res.status(200).send(updatedAttendance);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.deleteAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findByPk(req.params.id);
    if (!attendance)
      return res.status(404).send({ error: "Davomat yozuvi topilmadi" });

    const attendanceData = attendance.toJSON();
    await attendance.destroy();
    res.status(200).send(attendanceData);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.searchAttendances = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).send({ error: "Query parameter is required" });
    }

    const attendances = await Attendance.findAll({
      where: {
        [Op.or]: [
          { status: { [Op.iLike]: `%${query}%` } },
          { "$student.full_name$": { [Op.iLike]: `%${query}%` } },
          { "$group.name$": { [Op.iLike]: `%${query}%` } },
        ],
      },
      include,
      subQuery: false,
    });
    res.status(200).send(attendances);
  } catch (error) {
    res.status(500).send(error);
  }
};
