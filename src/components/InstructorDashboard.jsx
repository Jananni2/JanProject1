 import React, { useContext, useState, useEffect } from 'react';
import { SchoolContext } from '../context/SchoolContext';
import { 
  Box, Typography, Paper, List, ListItem, 
  ListItemText, Checkbox, Divider, Container, ListItemIcon,
  MenuItem, TextField
} from '@mui/material';

const InstructorDashboard = () => {
  const { subjects, toggleTopic } = useContext(SchoolContext);
  const [selectedId, setSelectedId] = useState('');

  // Auto-select the first subject if none selected
  useEffect(() => {
    if (subjects.length > 0 && !selectedId) {
      setSelectedId(subjects[0].id);
    }
  }, [subjects, selectedId]);

  const currentSubject = subjects.find(s => s.id === Number(selectedId));

  return (
    <Box sx={{ 
      minHeight: 'calc(100vh - 64px)', 
      width: '100vw',
      backgroundImage: 'url("https://img.freepik.com/premium-photo/cartoon-illustration-library-with-many-books_1008415-78576.jpg?w=2000")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex', 
      alignItems: 'center', // Centers the card vertically
      justifyContent: 'center' // Centers the card horizontally
    }}>
      <Container maxWidth="sm">
        <Paper sx={{ p: 4, borderRadius: 3, bgcolor: 'rgba(255, 255, 255, 0.95)', boxShadow: 10 }}>
          
          <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#0d1642', mb: 1, textAlign: 'center' }}>
            Instructor Marking Sheet
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3, textAlign: 'center' }}>
            Select a course and mark completed topics
          </Typography>

          {/* Normal Dropdown to Select Subject */}
          <TextField
            select
            fullWidth
            label="Choose Subject"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            sx={{ mb: 3 }}
          >
            {subjects.map((s) => (
              <MenuItem key={s.id} value={s.id}>
                {s.name} — {s.instructor}
              </MenuItem>
            ))}
          </TextField>

          <Divider sx={{ mb: 2 }} />

          {/* Syllabus List */}
          <Box sx={{ maxHeight: '400px', overflowY: 'auto' }}>
            {currentSubject ? (
              <List>
                {currentSubject.syllabus.length > 0 ? (
                  currentSubject.syllabus.map((topic, index) => (
                    <ListItem 
                      key={index} 
                      button 
                      onClick={() => toggleTopic(currentSubject.id, index)}
                      sx={{ borderRadius: 2, mb: 1 }}
                    >
                      <ListItemIcon>
                        <Checkbox 
                          checked={topic.completed} 
                          sx={{ color: '#0d1642', '&.Mui-checked': { color: '#0d1642' } }} 
                        />
                      </ListItemIcon>
                      <ListItemText 
                        primary={topic.name} 
                        sx={{ textDecoration: topic.completed ? 'line-through' : 'none' }} 
                      />
                    </ListItem>
                  ))
                ) : (
                  <Typography align="center" color="textSecondary" sx={{ py: 2 }}>
                    No syllabus topics found for this course.
                  </Typography>
                )}
              </List>
            ) : (
              <Typography align="center">Please select a subject above.</Typography>
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default InstructorDashboard;