const pool = require('../db');

// Helper function to generate admission number
const generateAdmissionNumber = async () => {
  const year = new Date().getFullYear();
  
  // Get the last admission number for the current year
  const query = `
    SELECT admission_number 
    FROM students 
    WHERE admission_number LIKE 'ADM${year}%'
    ORDER BY admission_number DESC 
    LIMIT 1
  `;
  
  const result = await pool.query(query);
  
  if (result.rows.length === 0) {
    // First student of the year
    return `ADM${year}0001`;
  }
  
  // Extract the sequence number and increment
  const lastNumber = result.rows[0].admission_number;
  const sequence = parseInt(lastNumber.slice(-4)) + 1;
  const paddedSequence = sequence.toString().padStart(4, '0');
  
  return `ADM${year}${paddedSequence}`;
};

// Get all students
const getAllStudents = async (req, res) => {
  try {
    const query = 'SELECT * FROM students ORDER BY created_at DESC';
    const result = await pool.query(query);
    
    res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching students',
      error: error.message
    });
  }
};

// Get student by ID
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const query = 'SELECT * FROM students WHERE id = $1';
    const result = await pool.query(query, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error fetching student:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching student',
      error: error.message
    });
  }
};

// Create new student
const createStudent = async (req, res) => {
  try {
    const { name, email, phone, course, year, address, photo_url } = req.body;
    
    // Validate required fields
    if (!name || !course || !year) {
      return res.status(400).json({
        success: false,
        message: 'Name, course, and year are required fields'
      });
    }
    
    // Generate admission number
    const admission_number = await generateAdmissionNumber();
    
    const query = `
      INSERT INTO students (admission_number, name, email, phone, course, year, address, photo_url)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;
    
    const values = [admission_number, name, email, phone, course, year, address, photo_url];
    const result = await pool.query(query, values);
    
    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error creating student:', error);
    
    // Handle unique constraint violation
    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'Student with this admission number already exists'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error creating student',
      error: error.message
    });
  }
};

// Update student
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, course, year, address, photo_url } = req.body;
    
    // Check if student exists
    const checkQuery = 'SELECT * FROM students WHERE id = $1';
    const checkResult = await pool.query(checkQuery, [id]);
    
    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    const query = `
      UPDATE students 
      SET name = $1, email = $2, phone = $3, course = $4, year = $5, address = $6, photo_url = $7
      WHERE id = $8
      RETURNING *
    `;
    
    const values = [name, email, phone, course, year, address, photo_url, id];
    const result = await pool.query(query, values);
    
    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error updating student:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating student',
      error: error.message
    });
  }
};

// Delete student
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if student exists
    const checkQuery = 'SELECT * FROM students WHERE id = $1';
    const checkResult = await pool.query(checkQuery, [id]);
    
    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    const query = 'DELETE FROM students WHERE id = $1 RETURNING *';
    const result = await pool.query(query, [id]);
    
    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error deleting student:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting student',
      error: error.message
    });
  }
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};
