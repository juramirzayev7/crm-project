const express = require("express");
const router = express.Router();
const groupController = require("../controller/groupController");

/**
 * @swagger
 * tags:
 *   name: Groups
 *   description: O'quv guruhlari
 */

/**
 * @swagger
 * /api/groups:
 *   get:
 *     tags: [Groups]
 *     summary: Get all groups
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Guruh nomi, kuni, vaqti, kurs yoki o'qituvchi bo'yicha qidiruv
 *       - in: query
 *         name: course_id
 *         schema:
 *           type: integer
 *       - in: query
 *         name: teacher_id
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A list of groups
 */
router.get("/groups", groupController.getGroups);

/**
 * @swagger
 * /api/groups/search:
 *   get:
 *     tags: [Groups]
 *     summary: Search groups by query
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Matching groups
 *       400:
 *         description: Query parameter is required
 */
router.get("/groups/search", groupController.searchGroups);

/**
 * @swagger
 * /api/groups:
 *   post:
 *     tags: [Groups]
 *     summary: Create a new group
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               course_id:
 *                 type: integer
 *               teacher_id:
 *                 type: integer
 *               days:
 *                 type: string
 *               time:
 *                 type: string
 *     responses:
 *       201:
 *         description: Group created
 *       400:
 *         description: Validation error
 *       404:
 *         description: Course or teacher not found
 */
router.post("/groups", groupController.createGroup);

/**
 * @swagger
 * /api/groups/{id}:
 *   get:
 *     tags: [Groups]
 *     summary: Get a group by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Group found
 *       404:
 *         description: Group not found
 */
router.get("/groups/:id", groupController.getGroupById);

/**
 * @swagger
 * /api/groups/{id}:
 *   put:
 *     tags: [Groups]
 *     summary: Update a group by ID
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
 *               name:
 *                 type: string
 *               course_id:
 *                 type: integer
 *               teacher_id:
 *                 type: integer
 *               days:
 *                 type: string
 *               time:
 *                 type: string
 *     responses:
 *       200:
 *         description: Group updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Group, course or teacher not found
 */
router.put("/groups/:id", groupController.updateGroup);

/**
 * @swagger
 * /api/groups/{id}:
 *   delete:
 *     tags: [Groups]
 *     summary: Delete a group by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Group deleted
 *       404:
 *         description: Group not found
 */
router.delete("/groups/:id", groupController.deleteGroup);

module.exports = router;
