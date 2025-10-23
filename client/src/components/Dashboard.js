import React from "react";
import "./Dashboard.css";

function Dashboard({ currentStudent, students, onLogout, onSwitchStudent }) {
  if (!currentStudent) {
    return <div className="loading">No student data found</div>;
  }

  return (
    <div className="dashboard">
      <header>
        <h1>Student Dashboard</h1>
        <div className="header-controls">
          <select
            className="student-selector"
            value={currentStudent.studentId}
            onChange={(e) => {
              const student = students.find(
                (s) => s.studentId === e.target.value
              );
              onSwitchStudent(student);
            }}
          >
            {students.map((student) => (
              <option key={student.studentId} value={student.studentId}>
                {student.name} (ID: {student.studentId})
              </option>
            ))}
          </select>

          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="student-info">
        <h2>Welcome, {currentStudent.name}</h2>
        <p>Student ID: {currentStudent.studentId}</p>
      </div>

      <main className="dashboard-content">
        <div className="card">
          <h2>Courses</h2>
          <div className="courses-list">
            {currentStudent.courses.map((course, index) => (
              <div key={index} className="course-item">
                <span>{course.name}</span>
                <span className="grade">{course.grade}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2>Assignments</h2>
          <div className="assignments-list">
            {currentStudent.assignments.map((assignment, index) => (
              <div key={index} className="assignment-item">
                <span>{assignment.title}</span>
                <span className="due-date">Due: {assignment.dueDate}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2>GPA</h2>
          <div className="gpa-display">
            <span className="gpa-value">{currentStudent.gpa}</span>
            <span className="gpa-label">Current GPA</span>
          </div>
        </div>

        <div className="card">
          <h2>Schedule</h2>
          <div className="schedule-list">
            {currentStudent.schedule.map((item, index) => (
              <div key={index} className="schedule-item">
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
