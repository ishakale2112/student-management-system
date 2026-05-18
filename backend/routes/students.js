const express = require('express');
const router = express.Router();
const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
} = require('../controllers/studentController');

// GET /students - Fetch all students
router.get('/', getAllStudents);

// GET /students/:id - Fetch one student by id
router.get('/:id', getStudentById);

// POST /students - Add new student
router.post('/', createStudent);

// PUT /students/:id - Update student details
router.put('/:id', updateStudent);

// DELETE /students/:id - Delete student by id
router.delete('/:id', deleteStudent);

module.exports = router;
