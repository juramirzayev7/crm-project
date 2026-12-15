const { Course } = require("../models");
const { validateCourse } = require("../validations/courseValidation");
const { Op } = require("sequelize");

exports.createCourse = async (req, res) => {
  const { error } = validateCourse(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const course = await Course.create(req.body);
    res.status(201).send(course);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getCourses = async (req, res) => {
  try {
    const { search } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const courses = await Course.findAll({
      where,
      order: [["createdAt", "DESC"]],
    });
    res.status(200).send(courses);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) return res.status(404).send({ error: "Kurs topilmadi" });
    res.status(200).send(course);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.updateCourse = async (req, res) => {
  const { error } = validateCourse(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) return res.status(404).send({ error: "Kurs topilmadi" });

    await course.update(req.body);
    res.status(200).send(course);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) return res.status(404).send({ error: "Kurs topilmadi" });

    const courseData = course.toJSON();
    await course.destroy();
    res.status(200).send(courseData);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.searchCourses = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).send({ error: "Query parameter is required" });
    }

    const courses = await Course.findAll({
      where: {
        [Op.or]: [
          { title: { [Op.iLike]: `%${query}%` } },
          { description: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(courses);
  } catch (error) {
    res.status(500).send(error);
  }
};
