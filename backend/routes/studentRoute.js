const express = require("express");
const router = express.Router();
const studentController = require("../controller/studentController");

/**
 * @swagger
 * tags:
 *   name: Students
 *   description: O'quvchilar
 */

/**
 * @swagger
 * /api/students:
 *   get:
 *     tags: [Students]
 *     summary: Get all students
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Ism, telefon, status yoki guruh nomi bo'yicha qidiruv
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: group_id
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A list of students
 */
router.get("/students", studentController.getStudents);

/**
 * @swagger
 * /api/students/search:
 *   get:
 *     tags: [Students]
 *     summary: Search students by query
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Matching students
 *       400:
 *         description: Query parameter is required
 */
router.get("/students/search", studentController.searchStudents);

/**
 * @swagger
 * /api/students:
 *   post:
 *     tags: [Students]
 *     summary: Create a new student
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
 *               group_id:
 *                 type: integer
 *               balance:
 *                 type: number
 *               status:
 *                 type: string
 *                 enum: [Faol, Qarzdor, Ta'tilda, Bitirgan]
 *     responses:
 *       201:
 *         description: Student created
 *       400:
 *         description: Validation error
 *       404:
 *         description: Group not found
 */
router.post("/students", studentController.createStudent);

/**
 * @swagger
 * /api/students/{id}:
 *   get:
 *     tags: [Students]
 *     summary: Get a student by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student found
 *       404:
 *         description: Student not found
 */
router.get("/students/:id", studentController.getStudentById);

/**
 * @swagger
 * /api/students/{id}:
 *   put:
 *     tags: [Students]
 *     summary: Update a student by ID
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
 *               group_id:
 *                 type: integer
 *               balance:
 *                 type: number
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Student updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Student or group not found
 */
router.put("/students/:id", studentController.updateStudent);

/**
 * @swagger
 * /api/students/{id}:
 *   delete:
 *     tags: [Students]
 *     summary: Delete a student by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student deleted
 *       404:
 *         description: Student not found
 */
router.delete("/students/:id", studentController.deleteStudent);

module.exports = router;
