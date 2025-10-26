import { Grid, Typography, Input, Button, Paper } from "@mui/material";
import { useEffect, useState } from "react";

const UserForm = ({ addUser, updateUser, data, isEdit }) => {
  const [id, setId] = useState(0);
  const [name, setName] = useState('');

  useEffect(() => {
    if (data?.id && data.id !== 0) {
      setId(data.id);
      setName(data.name);
    }
  }, [data]);

  return (
    <Paper 
      elevation={6} 
      sx={{ 
        padding: 4, 
        maxWidth: 600, 
        margin: '40px auto', 
        background: 'linear-gradient(135deg, #f9f9f9, #d0e6f7)', 
        borderRadius: '16px'
      }}
    >
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Typography 
            variant="h4" 
            sx={{ 
              color: '#3f51b5', 
              fontWeight: 'bold', 
              textAlign: 'center', 
              marginBottom: 3 
            }}
          >
            {isEdit ? 'Edit User' : 'Add New User'}
          </Typography>
        </Grid>

        <Grid item xs={12} sm={6} sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography 
            component="label" 
            htmlFor="id" 
            sx={{ width: '100px', fontWeight: 500, color: '#333' }}
          >
            ID
          </Typography>
          <Input
            type="number"
            id="id"
            value={id}
            onChange={e => setId(e.target.value)}
            sx={{
              flex: 1,
              padding: '6px 10px',
              borderRadius: '8px',
              border: '1px solid #888',
              '&:focus': {
                borderColor: '#3f51b5',
                boxShadow: '0 0 5px rgba(63, 81, 181, 0.5)'
              }
            }}
          />
        </Grid>

        <Grid item xs={12} sm={6} sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography 
            component="label" 
            htmlFor="name" 
            sx={{ width: '100px', fontWeight: 500, color: '#333' }}
          >
            Name
          </Typography>
          <Input
            type="text"
            id="name"
            value={name}
            onChange={e => setName(e.target.value)}
            sx={{
              flex: 1,
              padding: '6px 10px',
              borderRadius: '8px',
              border: '1px solid #888',
              '&:focus': {
                borderColor: '#3f51b5',
                boxShadow: '0 0 5px rgba(63, 81, 181, 0.5)'
              }
            }}
          />
        </Grid>

        <Grid item xs={12} sx={{ textAlign: 'center', marginTop: 2 }}>
          <Button
            onClick={() => isEdit ? updateUser({ id, name }) : addUser({ id, name })}
            sx={{
              padding: '10px 30px',
              borderRadius: '12px',
              fontWeight: 'bold',
              fontSize: '16px',
              background: isEdit ? '#ff8a65' : '#4caf50',
              color: '#fff',
              transition: 'all 0.3s',
              '&:hover': {
                opacity: 0.85,
                transform: 'scale(1.05)',
              }
            }}
          >
            {isEdit ? 'Update' : 'Add'}
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default UserForm;
