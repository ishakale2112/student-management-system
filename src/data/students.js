const initialStudentsData = [
  {
    id: 1,
    name: "John Smith",
    course: "Computer Science",
    year: "3rd Year",
    dob: "2001-05-15",
    email: "john.smith@university.edu",
    mobile: "+1 234-567-8901",
    gender: "Male",
    address: "123 Main St, City, State 12345",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
    status: "Active"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    course: "Data Science",
    year: "2nd Year",
    dob: "2002-08-22",
    email: "sarah.johnson@university.edu",
    mobile: "+1 234-567-8902",
    gender: "Female",
    address: "456 Oak Ave, City, State 12345",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    status: "Active"
  },
  {
    id: 3,
    name: "Michael Brown",
    course: "Software Engineering",
    year: "4th Year",
    dob: "2000-11-30",
    email: "michael.brown@university.edu",
    mobile: "+1 234-567-8903",
    gender: "Male",
    address: "789 Pine Rd, City, State 12345",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    status: "Active"
  },
  {
    id: 4,
    name: "Emily Davis",
    course: "Cybersecurity",
    year: "1st Year",
    dob: "2003-02-14",
    email: "emily.davis@university.edu",
    mobile: "+1 234-567-8904",
    gender: "Female",
    address: "321 Elm St, City, State 12345",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    status: "Active"
  },
  {
    id: 5,
    name: "David Wilson",
    course: "Computer Science",
    year: "3rd Year",
    dob: "2001-07-08",
    email: "david.wilson@university.edu",
    mobile: "+1 234-567-8905",
    gender: "Male",
    address: "654 Maple Dr, City, State 12345",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    status: "Inactive"
  },
  {
    id: 6,
    name: "Jessica Taylor",
    course: "Artificial Intelligence",
    year: "2nd Year",
    dob: "2002-04-25",
    email: "jessica.taylor@university.edu",
    mobile: "+1 234-567-8906",
    gender: "Female",
    address: "987 Cedar Ln, City, State 12345",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
    status: "Active"
  },
  {
    id: 7,
    name: "James Anderson",
    course: "Data Science",
    year: "4th Year",
    dob: "2000-09-12",
    email: "james.anderson@university.edu",
    mobile: "+1 234-567-8907",
    gender: "Male",
    address: "147 Birch Blvd, City, State 12345",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    status: "Active"
  },
  {
    id: 8,
    name: "Amanda Martinez",
    course: "Software Engineering",
    year: "1st Year",
    dob: "2003-01-18",
    email: "amanda.martinez@university.edu",
    mobile: "+1 234-567-8908",
    gender: "Female",
    address: "258 Spruce Way, City, State 12345",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amanda",
    status: "Active"
  }
];

// Get students from localStorage or use initial data
export const getStudents = () => {
  const stored = localStorage.getItem('students');
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem('students', JSON.stringify(initialStudentsData));
  return initialStudentsData;
};

// Save students to localStorage
export const saveStudents = (students) => {
  localStorage.setItem('students', JSON.stringify(students));
};

// Add a new student
export const addStudent = (studentData) => {
  const students = getStudents();
  const newStudent = {
    id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1,
    ...studentData,
    photo: studentData.photo || `https://api.dicebear.com/7.x/avataaars/svg?seed=${studentData.name}`,
    status: "Active"
  };
  students.push(newStudent);
  saveStudents(students);
  return newStudent;
};

// Delete a student
export const deleteStudent = (id) => {
  const students = getStudents();
  const filtered = students.filter(s => s.id !== id);
  saveStudents(filtered);
};

// Update a student
export const updateStudent = (id, updatedData) => {
  const students = getStudents();
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students[index] = { ...students[index], ...updatedData };
    saveStudents(students);
    return students[index];
  }
  return null;
};

// Export for backward compatibility
export const studentsData = getStudents();

export const coursesData = [
  { name: "Computer Science", students: 45 },
  { name: "Data Science", students: 32 },
  { name: "Software Engineering", students: 38 },
  { name: "Cybersecurity", students: 28 },
  { name: "Artificial Intelligence", students: 25 },
  { name: "Information Technology", students: 42 }
];
