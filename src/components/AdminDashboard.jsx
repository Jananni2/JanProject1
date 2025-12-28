 import React, { useContext, useState } from 'react';
import { SchoolContext } from '../context/SchoolContext';
import { 
  Box, Typography, Paper, TextField, Button, 
  Divider, MenuItem, Stack 
} from '@mui/material';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

const AdminDashboard = () => {
  const { subjects, addSubject, addTopic } = useContext(SchoolContext);
  
  const [subName, setSubName] = useState('');
  const [instName, setInstName] = useState('');
  const [selectedSubId, setSelectedSubId] = useState('');
  const [newTopic, setNewTopic] = useState('');

  const handleCreateSubject = () => {
    if (!subName || !instName) return;
    addSubject(subName, instName);
    setSubName('');
    setInstName('');
  };

  const handleAddTopic = () => {
    if (!selectedSubId || !newTopic) return;
    addTopic(Number(selectedSubId), newTopic);
    setNewTopic('');
  };

  return (
    <Box sx={{ 
      height: 'calc(100vh - 64px)', 
      width: '100vw',
      overflow: 'hidden', 
      backgroundImage: 'url("https://img.freepik.com/premium-photo/cartoon-illustration-library-with-many-books_1008415-78576.jpg?w=2000")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex', 
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      {/* Reduced Width to 380px for a more compact look */}
      <Paper sx={{ 
        width: '380px', 
        p: 3, 
        borderRadius: 3, 
        bgcolor: 'rgba(255, 255, 255, 0.98)', 
        boxShadow: '0px 15px 40px rgba(0,0,0,0.4)',
      }}>
        
        <Stack spacing={0.5} alignItems="center" sx={{ mb: 2 }}>
          <AdminPanelSettingsIcon sx={{ fontSize: 36, color: '#0d1642' }} />
          <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#0d1642' }}>
            Admin Panel
          </Typography>
        </Stack>

        <Divider sx={{ mb: 2 }}>NEW COURSE</Divider>

        <Stack spacing={1.5}>
          <TextField 
            fullWidth label="Subject" size="small" 
            value={subName} onChange={(e) => setSubName(e.target.value)} 
          />
          <TextField 
            fullWidth label="Instructor" size="small" 
            value={instName} onChange={(e) => setInstName(e.target.value)} 
          />
          <Button 
            variant="contained" fullWidth size="small"
            sx={{ bgcolor: '#0d1642', fontWeight: 'bold', py: 1 }}
            onClick={handleCreateSubject}
          >
            Create
          </Button>

          <Divider sx={{ my: 1 }}>SYLLABUS</Divider>

          <TextField
            select
            fullWidth
            label="Select Subject"
            size="small"
            value={selectedSubId}
            onChange={(e) => setSelectedSubId(e.target.value)}
          >
            {subjects.map((s) => (
              <MenuItem key={s.id} value={s.id} sx={{ fontSize: '0.9rem' }}>{s.name}</MenuItem>
            ))}
          </TextField>
          <TextField 
            fullWidth label="Topic Name" size="small" 
            value={newTopic} onChange={(e) => setNewTopic(e.target.value)} 
          />
          <Button 
            variant="contained" fullWidth size="small" color="secondary" 
            sx={{ fontWeight: 'bold', py: 1 }}
            onClick={handleAddTopic}
          >
            Add Topic
          </Button>
        </Stack>

        <Box sx={{ mt: 2.5, textAlign: 'center' }}>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Database: {subjects.length} Subjects
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default AdminDashboard;