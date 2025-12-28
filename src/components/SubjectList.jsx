 import React, { useContext, useState } from 'react';
import { SchoolContext } from '../context/SchoolContext';
import { 
  Box, Typography, Grid, Card, CardContent, Button, 
  Container, Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem, ListItemText 
} from '@mui/material';

const SubjectList = () => {
  const { subjects, enrollStudent, user } = useContext(SchoolContext);
  
  // State for the Modal
  const [open, setOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);

  const handleOpen = (subject) => {
    setSelectedSubject(subject);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedSubject(null);
  };

  return (
    <Box sx={{ 
      height: 'calc(100vh - 64px)', 
      width: '100vw',
      backgroundImage: 'url("https://img.freepik.com/premium-photo/cartoon-illustration-library-with-many-books_1008415-78576.jpg?w=2000")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      overflow: 'hidden', 
      display: 'flex', flexDirection: 'column'
    }}>
      <Container maxWidth="lg" sx={{ flexGrow: 1, mt: 6, mb: 4, display: 'flex', flexDirection: 'column', height: '100%' }}>
        
        <Box sx={{ bgcolor: '#0d1642', color: 'white', p: 2, mb: 4, borderRadius: 1, textAlign: 'center' }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>Available Subjects</Typography>
        </Box>

        <Box sx={{ flexGrow: 1, overflowY: 'auto', pr: 1 }}>
          <Grid container spacing={3}>
            {subjects.map((subject) => (
              <Grid item xs={12} sm={6} md={4} key={subject.id}>
                <Card sx={{ bgcolor: 'white', borderRadius: 2, textAlign: 'center' }}>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#0d1642', mb: 1 }}>
                      {subject.name}
                    </Typography>
                    <Typography color="textSecondary" sx={{ mb: 2 }}>
                      Instructor: {subject.instructor}
                    </Typography>
                    
                    {/* View Details Button */}
                    <Button 
                      fullWidth 
                      variant="outlined" 
                      onClick={() => handleOpen(subject)}
                      sx={{ color: '#0d1642', borderColor: '#0d1642', mb: 1, textTransform: 'none' }}
                    >
                      View Syllabus
                    </Button>

                    {subject.enrolled && (
                      <Typography sx={{ color: 'green', fontWeight: 'bold' }}>✓ Enrolled</Typography>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>

      {/* --- SUBJECT DETAILS MODAL --- */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
        {selectedSubject && (
          <>
            <DialogTitle sx={{ bgcolor: '#0d1642', color: 'white', fontWeight: 'bold' }}>
              {selectedSubject.name} Details
            </DialogTitle>
            <DialogContent sx={{ mt: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Syllabus Highlights:</Typography>
              <List dense>
                {['Introduction to Topic', 'Advanced Theory', 'Hands-on Projects', 'Final Assessment'].map((item) => (
                  <ListItem key={item}>
                    <ListItemText primary={`• ${item}`} />
                  </ListItem>
                ))}
              </List>
              <Typography variant="body2" color="textSecondary">
                Led by {selectedSubject.instructor}. This course covers fundamental concepts and practical applications.
              </Typography>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={handleClose} color="inherit">Cancel</Button>
              {!selectedSubject.enrolled && user.role === 'student' && (
                <Button 
                  variant="contained" 
                  onClick={() => { enrollStudent(selectedSubject.id); handleClose(); }}
                  sx={{ bgcolor: '#0d1642' }}
                >
                  Confirm Enrollment
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default SubjectList;