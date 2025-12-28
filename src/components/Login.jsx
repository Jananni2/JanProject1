 import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { SchoolContext } from '../context/SchoolContext';
import { 
  Box, Typography, Paper, Button, TextField, Stack, IconButton, Snackbar, Alert, Divider 
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SchoolIcon from '@mui/icons-material/School';

const Login = () => {
  const { login } = useContext(SchoolContext);
  const navigate = useNavigate();
  
  const [selectedRole, setSelectedRole] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    let isValid = false;
    
    // Credential logic
    if (selectedRole === 'admin' && email === 'admin@school.com' && password === 'admin123') isValid = true;
    else if (selectedRole === 'instructor' && email === 'teacher@school.com' && password === 'teacher123') isValid = true;
    else if (selectedRole === 'student' && email === 'student@school.com' && password === 'student123') isValid = true;

    if (isValid) {
      setError('');
      setShowSuccess(true);
      setTimeout(() => {
        login(selectedRole);
        if (selectedRole === 'student') navigate('/');
        else if (selectedRole === 'instructor') navigate('/instructor');
        else if (selectedRole === 'admin') navigate('/admin');
      }, 1200);
    } else {
      setError('Invalid email or password!');
    }
  };

  return (
    <Box sx={{ 
      height: '100vh', width: '100vw', overflow: 'hidden',
      backgroundImage: 'url("https://img.freepik.com/premium-photo/cartoon-illustration-library-with-many-books_1008415-78576.jpg?w=2000")',
      backgroundSize: 'cover', backgroundPosition: 'center',
      display: 'flex', justifyContent: 'center', alignItems: 'center'
    }}>
      <Paper sx={{ 
        width: '400px', p: 4, borderRadius: 4, 
        bgcolor: 'rgba(255, 255, 255, 0.98)', textAlign: 'center',
        boxShadow: '0px 15px 35px rgba(0,0,0,0.3)'
      }}>
        
        {/* APP TITLE */}
        <Box sx={{ mb: 3 }}>
          <SchoolIcon sx={{ fontSize: 50, color: '#0d1642', mb: 1 }} />
          <Typography variant="h4" fontWeight="bold" sx={{ color: '#0d1642' }}>
            EduFlow Portal
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Digital Learning Management System
          </Typography>
        </Box>

        {!selectedRole ? (
          <>
            <Divider sx={{ mb: 3 }}>SELECT YOUR PATH</Divider>
            
            {/* INSTRUCTIONS */}
            <Typography variant="body2" sx={{ mb: 3, color: '#555', fontStyle: 'italic' }}>
              Please select your role below to access your personalized dashboard and curriculum tools.
            </Typography>

            <Stack spacing={2}>
              <Button variant="outlined" fullWidth onClick={() => setSelectedRole('student')}>Student Login</Button>
              <Button variant="outlined" fullWidth onClick={() => setSelectedRole('instructor')}>Teacher Login</Button>
              <Button variant="contained" fullWidth sx={{ bgcolor: '#0d1642' }} onClick={() => setSelectedRole('admin')}>Admin Portal</Button>
            </Stack>
          </>
        ) : (
          <form onSubmit={handleLogin}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <IconButton onClick={() => {setSelectedRole(null); setError('');}} size="small">
                <ArrowBackIcon />
              </IconButton>
              <Typography variant="h6" sx={{ ml: 1, fontWeight: 'bold', textTransform: 'capitalize' }}>
                {selectedRole} Access
              </Typography>
            </Box>

            {/* LOGIN INSTRUCTIONS */}
            <Typography variant="caption" display="block" sx={{ mb: 2, textAlign: 'left', color: '#666' }}>
              Enter your registered school email and password to continue to the {selectedRole} area.
            </Typography>

            <Stack spacing={2}>
              <TextField label="Email" type="email" fullWidth size="small" required value={email} onChange={(e) => setEmail(e.target.value)} />
              <TextField label="Password" type="password" fullWidth size="small" required value={password} onChange={(e) => setPassword(e.target.value)} />
              {error && <Typography variant="caption" color="error">{error}</Typography>}
              <Button type="submit" variant="contained" fullWidth sx={{ bgcolor: '#0d1642', mt: 1, py: 1.2 }}>
                Login to Dashboard
              </Button>
            </Stack>
          </form>
        )}
      </Paper>

      <Snackbar open={showSuccess} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <Alert severity="success" variant="filled" sx={{ width: '100%' }}>
          Authenticating... Welcome Back!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Login;