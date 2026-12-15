const express = require("express");
const router = express.Router();
const attendanceController = require("../controller/attendanceController");

/**
 * @swagger
 * tags:
 *   name: Attendances
 *   description: Davomat
 */

/**
 * @swagger
 * /api/attendances:
 *   get:
 *     tags: [Attendances]
 *     summary: Get all attendance records
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: O'quvchi ismi, guruh nomi yoki status bo'yicha qidiruv
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: student_id
 *         schema:
 *           type: integer
 *       - in: query
 *         name: group_id
 *         schema:
 *           type: integer
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: A list of attendance records
 */
router.get("/attendances", attendanceController.getAttendances);

/**
 * @swagger
 * /api/attendances/search:
 *   get:
 *     tags: [Attendances]
 *     summary: Search attendance records by query
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Matching attendance records
 *       400:
 *         description: Query parameter is required
 */
router.get("/attendances/search", attendanceController.searchAttendances);

/**
 * @swagger
 * /api/attendances:
 *   post:
 *     tags: [Attendances]
 *     summary: Create a new attendance record
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_id:
 *                 type: integer
 *               group_id:
 *                 type: integer
 *               date:
 *                 type: string
 *                 format: date
 *               status:
 *                 type: string
 *                 enum: [Keldi, Kelmadi, Kechikdi, Sababli]
 *     responses:
 *       201:
 *         description: Attendance created
 *       400:
 *         description: Validation error
 *       404:
 *         description: Student or group not found
 */
router.post("/attendances", attendanceController.createAttendance);

/**
 * @swagger
 * /api/attendances/{id}:
 *   get:
 *     tags: [Attendances]
 *     summary: Get an attendance record by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Attendance found
 *       404:
 *         description: Attendance not found
 */
router.get("/attendances/:id", attendanceController.getAttendanceById);

/**
 * @swagger
 * /api/attendances/{id}:
 *   put:
 *     tags: [Attendances]
 *     summary: Update an attendance record by ID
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
 *               student_id:
 *                 type: integer
 *               group_id:
 *                 type: integer
 *               date:
 *                 type: string
 *                 format: date
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Attendance updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Attendance, student or group not found
 */
router.put("/attendances/:id", attendanceController.updateAttendance);

/**
 * @swagger
 * /api/attendances/{id}:
 *   delete:
 *     tags: [Attendances]
 *     summary: Delete an attendance record by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Attendance deleted
 *       404:
 *         description: Attendance not found
 */
router.delete("/attendances/:id", attendanceController.deleteAttendance);

module.exports = router;
