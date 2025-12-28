 import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { SchoolProvider, SchoolContext } from './context/SchoolContext';
import { AppBar, Toolbar, Button, Typography } from '@mui/material';

import SubjectList from './components/SubjectList';
import InstructorDashboard from './components/InstructorDashboard';
import ProgressDashboard from './components/ProgressDashboard';
import AdminDashboard from './components/AdminDashboard'; // Import Admin page
import Login from './components/Login';

// Sub-component to handle Navbar visibility and Role-based buttons
const Navigation = () => {
  const { user, logout } = useContext(SchoolContext);
  if (!user) return null;

  return (
    <AppBar 
      position="static" 
      sx={{ 
        backgroundColor: '#050827ff', // Navy Blue
        width: '100%', 
        boxShadow: 'none' 
      }}
    >
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold', color: 'white' }}>
          School Management
        </Typography>

        {/* Home / Subjects - Visible to everyone */}
        <Button color="inherit" component={Link} to="/" sx={{ color: 'white' }}>Subjects</Button>

        {/* Student Only */}
        {user.role === 'student' && (
          <Button color="inherit" component={Link} to="/progress" sx={{ color: 'white' }}>My Progress</Button>
        )}

        {/* Instructor Only */}
        {user.role === 'instructor' && (
          <Button color="inherit" component={Link} to="/instructor" sx={{ color: 'white' }}>Manage Syllabus</Button>
        )}

        {/* Admin Only - NEW */}
        {user.role === 'admin' && (
          <Button color="inherit" component={Link} to="/admin" sx={{ color: 'white', fontWeight: 'bold' }}>Admin Panel</Button>
        )}

        <Button 
          onClick={logout} 
          sx={{ ml: 2, backgroundColor: '#dc0f0fff', color: 'white', '&:hover': { bgcolor: '#b80d0d' } }}
        >
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
};

const ProtectedRoute = ({ children, role }) => {
  const { user } = useContext(SchoolContext);
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
};

function App() {
  return (
    <SchoolProvider>
      <Router>
        <Navigation />
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* Default Page */}
          <Route path="/" element={<ProtectedRoute><SubjectList /></ProtectedRoute>} />
          
          {/* Student Progress */}
          <Route path="/progress" element={<ProtectedRoute role="student"><ProgressDashboard /></ProtectedRoute>} />
          
          {/* Teacher/Instructor Dashboard */}
          <Route path="/instructor" element={<ProtectedRoute role="instructor"><InstructorDashboard /></ProtectedRoute>} />
          
          {/* Admin Dashboard - NEW */}
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
          
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    </SchoolProvider>
  );
}

export default App;