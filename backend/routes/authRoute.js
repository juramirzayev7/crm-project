const express = require("express");
const router = express.Router();
const authController = require("../controller/authController");

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Foydalanuvchi autentifikatsiyasi (PostgreSQL users jadvali)
 */

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login with email and password
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Token and user
 *       401:
 *         description: Invalid credentials
 */
router.post("/auth/login", authController.login);

/**
 * @swagger
 * /api/auth/me:
 *   get:
 *     tags: [Auth]
 *     summary: Get current user by Bearer token
 *     responses:
 *       200:
 *         description: Current user
 *       401:
 *         description: Invalid or expired token
 */
router.get("/auth/me", authController.me);

module.exports = router;
