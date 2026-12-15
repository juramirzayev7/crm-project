const express = require("express");
const router = express.Router();
const teacherController = require("../controller/teacherController");

/**
 * @swagger
 * tags:
 *   name: Teachers
 *   description: O'qituvchilar
 */

/**
 * @swagger
 * /api/teachers:
 *   get:
 *     tags: [Teachers]
 *     summary: Get all teachers
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Ism, telefon yoki mutaxassislik bo'yicha qidiruv
 *       - in: query
 *         name: specialty
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of teachers
 */
router.get("/teachers", teacherController.getTeachers);

/**
 * @swagger
 * /api/teachers/search:
 *   get:
 *     tags: [Teachers]
 *     summary: Search teachers by query
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Matching teachers
 *       400:
 *         description: Query parameter is required
 */
router.get("/teachers/search", teacherController.searchTeachers);

/**
 * @swagger
 * /api/teachers:
 *   post:
 *     tags: [Teachers]
 *     summary: Create a new teacher
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               full_name:
 *                 type: string
 *               phone:
 *                 type: string
 *               specialty:
 *                 type: string
 *               salary_percent:
 *                 type: number
 *     responses:
 *       201:
 *         description: Teacher created
 *       400:
 *         description: Validation error
 */
router.post("/teachers", teacherController.createTeacher);

/**
 * @swagger
 * /api/teachers/{id}:
 *   get:
 *     tags: [Teachers]
 *     summary: Get a teacher by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Teacher found
 *       404:
 *         description: Teacher not found
 */
router.get("/teachers/:id", teacherController.getTeacherById);

/**
 * @swagger
 * /api/teachers/{id}:
 *   put:
 *     tags: [Teachers]
 *     summary: Update a teacher by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               full_name:
 *                 type: string
 *               phone:
 *                 type: string
 *               specialty:
 *                 type: string
 *               salary_percent:
 *                 type: number
 *     responses:
 *       200:
 *         description: Teacher updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Teacher not found
 */
router.put("/teachers/:id", teacherController.updateTeacher);

/**
 * @swagger
 * /api/teachers/{id}:
 *   delete:
 *     tags: [Teachers]
 *     summary: Delete a teacher by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Teacher deleted
 *       404:
 *         description: Teacher not found
 */
router.delete("/teachers/:id", teacherController.deleteTeacher);

module.exports = router;
