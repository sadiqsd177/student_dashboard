const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/studentdb')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
  name: String,
  studentId: String,
  courses: [{
    name: String,
    grade: String
  }],
  assignments: [{
    title: String,
    dueDate: String
  }],
  gpa: Number,
  schedule: [String]
});

const Student = mongoose.model('Student', studentSchema);

// Routes
app.get('/api/student/:id', async (req, res) => {
  try {
    const student = await Student.findOne({ studentId: req.params.id });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/student', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all students
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find({});
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Seed data
app.post('/api/seed', async (req, res) => {
  const sampleStudents = [
    {
      name: "Srikanth",
      studentId: "12345",
      courses: [
        { name: "Mathematics", grade: "A" },
        { name: "Physics", grade: "B+" },
        { name: "Chemistry", grade: "A-" }
      ],
      assignments: [
        { title: "Math Homework #5", dueDate: "Dec 15" },
        { title: "Physics Lab Report", dueDate: "Dec 18" }
      ],
      gpa: 3.7,
      schedule: ["9:00 AM - Mathematics", "11:00 AM - Physics", "2:00 PM - Chemistry"]
    },
    {
      name: "hasma",
      studentId: "67890",
      courses: [
        { name: "Computer Science", grade: "A+" },
        { name: "Statistics", grade: "A" },
        { name: "English", grade: "B+" }
      ],
      assignments: [
        { title: "CS Project", dueDate: "Dec 20" },
        { title: "Stats Assignment", dueDate: "Dec 16" }
      ],
      gpa: 3.9,
      schedule: ["10:00 AM - Computer Science", "1:00 PM - Statistics", "3:00 PM - English"]
    },
    {
      name: "alhuma",
      studentId: "11111",
      courses: [
        { name: "Biology", grade: "B" },
        { name: "Chemistry", grade: "B+" },
        { name: "Mathematics", grade: "A-" }
      ],
      assignments: [
        { title: "Bio Lab Report", dueDate: "Dec 22" },
        { title: "Chem Quiz", dueDate: "Dec 14" }
      ],
      gpa: 3.4,
      schedule: ["8:00 AM - Biology", "12:00 PM - Chemistry", "4:00 PM - Mathematics"]
    }
  ];

  try {
    await Student.deleteMany({});
    await Student.insertMany(sampleStudents);
    res.json({ message: "Sample data created for multiple students" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});