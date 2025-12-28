 import React, { useContext } from 'react';
import { SchoolContext } from '../context/SchoolContext';
import { Box, Typography, Grid, Card, CardContent, LinearProgress, Container } from '@mui/material';

const ProgressDashboard = () => {
  const { subjects } = useContext(SchoolContext);
  
  const enrolledSubjects = subjects.filter(s => s.enrolled);

  return (
    <Box sx={{ 
      height: 'calc(100vh - 64px)', 
      width: '100vw',
      backgroundImage: 'url("https://img.freepik.com/premium-photo/cartoon-illustration-library-with-many-books_1008415-78576.jpg?w=2000")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex', flexDirection: 'column'
    }}>
      <Container maxWidth="lg" sx={{ flexGrow: 1, mt: 4 }}>
        <Box sx={{ bgcolor: '#0d1642', color: 'white', p: 2, mb: 4, borderRadius: 1, textAlign: 'center' }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>My Progress</Typography>
        </Box>

        <Box sx={{ flexGrow: 1, overflowY: 'auto' }}>
          {enrolledSubjects.map((subject) => {
            // Calculate percentage based on the syllabus array in Context
            const total = subject.syllabus.length;
            const completed = subject.syllabus.filter(t => t.completed).length;
            const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

            return (
              <Card key={subject.id} sx={{ mb: 2, borderLeft: '8px solid #0d1642' }}>
                 <CardContent sx={{ display: 'flex', alignItems: 'center', p: 3 }}>
  <Box sx={{ flexGrow: 1 }}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{subject.name}</Typography>
      {/* Show a green checkmark if finished */}
      {progress === 100 && (
        <Typography sx={{ color: 'green', fontWeight: 'bold', fontSize: '0.8rem' }}>
          ✓ COMPLETED
        </Typography>
      )}
    </Box>
    <Typography variant="body2" color="textSecondary">{subject.instructor}</Typography>
  </Box>
  
  <Box sx={{ width: '40%' }}>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
       <Typography variant="body2" color="textSecondary">
         {completed}/{total} Topics
       </Typography>
       <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#0d1642' }}>
         {progress}%
       </Typography>
    </Box>
    <LinearProgress 
      variant="determinate" 
      value={progress} 
      sx={{ 
        height: 10, 
        borderRadius: 5, 
        bgcolor: '#eee', 
        '& .MuiLinearProgress-bar': { bgcolor: progress === 100 ? '#2e7d32' : '#0d1642' } 
      }} 
    />
  </Box>
</CardContent>
              </Card>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default ProgressDashboard;