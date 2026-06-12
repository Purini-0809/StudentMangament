const express = require("express");
const router = express.Router();

const {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
  registerUser,
  loginUser,
} = require("../controllers/studentController");

// Student CRUD
router.get("/", getStudents);
router.post("/", createStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

// Auth Routes
router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;