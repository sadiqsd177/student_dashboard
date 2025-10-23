import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Login from './Login';
import Dashboard from './components/Dashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isLoggedIn) {
      fetchStudents();
    }
  }, [isLoggedIn]);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/seed');
      const response = await axios.get('http://localhost:5000/api/students');
      setStudents(response.data);
      setCurrentStudent(response.data[0]);
    } catch (error) {
      console.error('Error fetching students:', error);
      // Fallback data if server is not running
      const fallbackStudents = [
        {
          name: "John Doe",
          studentId: "12345",
          courses: [{ name: "Mathematics", grade: "A" }, { name: "Physics", grade: "B+" }],
          assignments: [{ title: "Math Homework #5", dueDate: "Dec 15" }],
          gpa: 3.7,
          schedule: ["9:00 AM - Mathematics", "11:00 AM - Physics"]
        }
      ];
      setStudents(fallbackStudents);
      setCurrentStudent(fallbackStudents[0]);
    }
    setLoading(false);
  };

  const handleLogin = (studentId) => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentStudent(null);
    setStudents([]);
  };

  const switchStudent = (student) => {
    setCurrentStudent(student);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Dashboard 
      currentStudent={currentStudent}
      students={students}
      onLogout={handleLogout}
      onSwitchStudent={switchStudent}
    />
  );
}

export default App;