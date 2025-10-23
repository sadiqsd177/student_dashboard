# Student Dashboard - MERN Stack

A modern student dashboard built with MongoDB, Express, React, and Node.js featuring authentication, multiple student profiles, and a responsive design.

## Features

- 🔐 **User Authentication** - Secure login system
- 👥 **Multiple Students** - Switch between different student profiles
- 📊 **Dashboard Analytics** - View courses, grades, GPA, and schedules
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🎨 **Modern UI** - Glassmorphism design with gradients and animations

## Tech Stack

- **Frontend**: React, Axios, CSS3
- **Backend**: Node.js, Express
- **Database**: MongoDB, Mongoose
- **Development**: Nodemon, Concurrently

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/student-dashboard.git
   cd student-dashboard
   ```

2. **Install Dependencies**
   ```bash
   npm run install-all
   ```

3. **Environment Setup**
   - Create a `.env` file in the root directory
   - Add your MongoDB connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/studentdb
   PORT=5000
   ```

4. **Start MongoDB**
   - Make sure MongoDB is running on your system
   - Or use MongoDB Atlas cloud database

5. **Run the Application**
   ```bash
   npm run dev
   ```

6. **Access the Dashboard**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Login Credentials

For demo purposes, use these credentials:
- **Email**: `student@example.com` **Password**: `123456`
- **Email**: `srikanth1@exapmle.com` **Password**: `srikanth123`
- **Email**: `hasma@exapmle.com` **Password**: `hasma2006`
- **Email**: `karimulla` **Password**: `123456`

## API Endpoints

- `GET /api/students` - Get all students
- `GET /api/student/:id` - Get specific student data
- `POST /api/student` - Create new student
- `POST /api/seed` - Create sample data

## Project Structure

```
student-dashboard/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   └── package.json
├── server/                # Express backend
│   └── server.js         # Server configuration
├── package.json          # Root package.json
└── README.md
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

## Future Enhancements

- [ ] Real-time notifications
- [ ] Grade analytics and charts
- [ ] Assignment submission system
- [ ] Teacher portal
- [ ] Mobile app version