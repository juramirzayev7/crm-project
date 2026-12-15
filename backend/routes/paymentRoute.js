const express = require("express");
const router = express.Router();
const paymentController = require("../controller/paymentController");

/**
 * @swagger
 * tags:
 *   name: Payments
 *   description: To'lovlar
 */

/**
 * @swagger
 * /api/payments:
 *   get:
 *     tags: [Payments]
 *     summary: Get all payments
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: O'quvchi ismi, guruh, izoh yoki to'lov turi bo'yicha qidiruv
 *       - in: query
 *         name: student_id
 *         schema:
 *           type: integer
 *       - in: query
 *         name: group_id
 *         schema:
 *           type: integer
 *       - in: query
 *         name: payment_type
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of payments
 */
router.get("/payments", paymentController.getPayments);

/**
 * @swagger
 * /api/payments/search:
 *   get:
 *     tags: [Payments]
 *     summary: Search payments by query
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Matching payments
 *       400:
 *         description: Query parameter is required
 */
router.get("/payments/search", paymentController.searchPayments);

/**
 * @swagger
 * /api/payments:
 *   post:
 *     tags: [Payments]
 *     summary: Create a new payment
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
 *               amount:
 *                 type: number
 *               payment_type:
 *                 type: string
 *               note:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Payment created
 *       400:
 *         description: Validation error
 *       404:
 *         description: Student or group not found
 */
router.post("/payments", paymentController.createPayment);

/**
 * @swagger
 * /api/payments/{id}:
 *   get:
 *     tags: [Payments]
 *     summary: Get a payment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Payment found
 *       404:
 *         description: Payment not found
 */
router.get("/payments/:id", paymentController.getPaymentById);

/**
 * @swagger
 * /api/payments/{id}:
 *   put:
 *     tags: [Payments]
 *     summary: Update a payment by ID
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
 *               amount:
 *                 type: number
 *               payment_type:
 *                 type: string
 *               note:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Payment updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Payment, student or group not found
 */
router.put("/payments/:id", paymentController.updatePayment);

/**
 * @swagger
 * /api/payments/{id}:
 *   delete:
 *     tags: [Payments]
 *     summary: Delete a payment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Payment deleted
 *       404:
 *         description: Payment not found
 */
router.delete("/payments/:id", paymentController.deletePayment);

module.exports = router;
