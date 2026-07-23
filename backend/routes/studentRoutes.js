const express = require("express");

const router = express.Router();

const {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/authorize");

const upload = require("../middleware/upload");
// Anyone who is logged in can view students
router.get("/", protect, getAllStudents);
router.get("/:id", protect, getStudentById);

/**
 * @swagger
 * /api/students:
 *   post:
 *     summary: Create a new student
 *     tags:
 *       - Students
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - age
 *               - department
 *               - email
 *             properties:
 *               name:
 *                 type: string
 *               age:
 *                 type: integer
 *               department:
 *                 type: string
 *               email:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Student created successfully
 */

// Only admins can modify students
router.post(
    "/",
    protect,
    authorize("admin"),
    upload.single("image"),
    createStudent
);

router.put("/:id", protect, authorize("admin"), updateStudent);

router.delete("/:id", protect, authorize("admin"), deleteStudent);

module.exports = router;