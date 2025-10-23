import React, { useState } from 'react';

function Login({ onLogin }) {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Valid credentials
    const validCredentials = [
      { id: 'student@example.com', password: '123456' },
      { id: 'srikanth1@exapmle.com', password: 'srikanth123' },
      { id: 'hasma@exapmle.com', password: 'hasma2006' },
      { id: 'karimulla', password: '123456' }
    ];
    
    const isValid = validCredentials.some(
      cred => cred.id === studentId && cred.password === password
    );
    
    if (isValid) {
      onLogin(studentId);
    } else {
      alert('Invalid credentials!');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Student Portal Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Student ID</label>
            <input
              type="text"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="Enter your student ID"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          <button type="submit" className="login-btn">Login</button>
        </form>
        <div className="demo-info">
          <p><strong>Valid Credentials:</strong></p>
        </div>
      </div>
    </div>
  );
}

export default Login;