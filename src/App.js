import './App.css';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Container } from '@mui/material';

export default function App() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ mt: 8, mb: 8 }}>
      <Box 
        sx={{ 
          textAlign: 'center', 
          padding: 4, 
          borderRadius: 2, 
          boxShadow: 3, 
          background: 'linear-gradient(135deg, #f0f4f8, #d0e6f7)' 
        }}
      >
        <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#3f51b5', mb: 2 }}>
          Welcome to SJ CodeLabs
        </Typography>
        <Typography variant="h6" sx={{ color: '#555', mb: 4 }}>
          Manage users efficiently with this dashboard
        </Typography>
        <Button
          variant="contained"
          sx={{ 
            margin: 1,
            padding: '12px 30px',
            borderRadius: 2,
            background: 'linear-gradient(45deg, #4caf50, #81c784)',
            '&:hover': { opacity: 0.85 }
          }}
          onClick={() => navigate('/users')}
        >
          Users
        </Button>

      </Box>
    </Container>
  );
}
