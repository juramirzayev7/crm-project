const express = require("express");
const router = express.Router();
const leadController = require("../controller/leadController");

/**
 * @swagger
 * tags:
 *   name: Leads
 *   description: Murojaatlar / Lidlar
 */

/**
 * @swagger
 * /api/leads:
 *   get:
 *     tags: [Leads]
 *     summary: Get all leads
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Ism, telefon, kurs yoki status bo'yicha qidiruv
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of leads
 */
router.get("/leads", leadController.getLeads);

/**
 * @swagger
 * /api/leads/search:
 *   get:
 *     tags: [Leads]
 *     summary: Search leads by query
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Matching leads
 *       400:
 *         description: Query parameter is required
 */
router.get("/leads/search", leadController.searchLeads);

/**
 * @swagger
 * /api/leads:
 *   post:
 *     tags: [Leads]
 *     summary: Create a new lead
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
 *               course_name:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [Yangi, Bog'lanildi, Sotuvga aylantirildi, Rad etildi]
 *     responses:
 *       201:
 *         description: Lead created
 *       400:
 *         description: Validation error
 */
router.post("/leads", leadController.createLead);

/**
 * @swagger
 * /api/leads/{id}:
 *   get:
 *     tags: [Leads]
 *     summary: Get a lead by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lead found
 *       404:
 *         description: Lead not found
 */
router.get("/leads/:id", leadController.getLeadById);

/**
 * @swagger
 * /api/leads/{id}:
 *   put:
 *     tags: [Leads]
 *     summary: Update a lead by ID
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
 *               course_name:
 *                 type: string
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Lead updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Lead not found
 */
router.put("/leads/:id", leadController.updateLead);

/**
 * @swagger
 * /api/leads/{id}:
 *   delete:
 *     tags: [Leads]
 *     summary: Delete a lead by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lead deleted
 *       404:
 *         description: Lead not found
 */
router.delete("/leads/:id", leadController.deleteLead);

module.exports = router;
