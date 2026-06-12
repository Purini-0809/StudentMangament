const students = [];

// GET Students
const getStudents = (req, res) => {
  res.json(students);
};

// CREATE Student
const createStudent = (req, res) => {
  const student = {
    id: Date.now(),
    ...req.body,
  };

  students.push(student);

  res.status(201).json({
    message: "Student Created",
    student,
  });
};

// UPDATE Student
const updateStudent = (req, res) => {
  const id = parseInt(req.params.id);

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student Not Found",
    });
  }

  Object.assign(student, req.body);

  res.json({
    message: "Student Updated",
    student,
  });
};

// DELETE Student
const deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);

  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Student Not Found",
    });
  }

  students.splice(index, 1);

  res.json({
    message: "Student Deleted",
  });
};

// REGISTER
const registerUser = (req, res) => {
  const { name, email, password, role } = req.body;

  res.status(201).json({
    message: "Registration Successful",
    user: {
      name,
      email,
      role,
    },
  });
};

// LOGIN
const loginUser = (req, res) => {
  const { email, password } = req.body;

  res.status(200).json({
    message: "Login Successful",
    token: "sample_jwt_token",
    email,
  });
};

module.exports = {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
  registerUser,
  loginUser,
};