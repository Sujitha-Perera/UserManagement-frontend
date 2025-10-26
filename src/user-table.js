import React from 'react';
import { Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";

const UsersTable = ({ rows, selectedUser, deleteUser }) => {
  return (
    <TableContainer 
      component={Paper} 
      sx={{ 
        maxWidth: 800, 
        margin: '40px auto', 
        boxShadow: '0 5px 15px rgba(0,0,0,0.2)', 
        borderRadius: '12px',
        overflow: 'hidden'
      }}
    >
      <Table>
        <TableHead sx={{ backgroundColor: '#3f51b5' }}>
          <TableRow>
            <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>ID</TableCell>
            <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Name</TableCell>
            <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.length > 0 ? (
            rows.map((row, index) => (
              <TableRow 
                key={row.id} 
                sx={{ 
                  '&:nth-of-type(odd)': { backgroundColor: '#f5f5f5' }, 
                  '&:hover': { backgroundColor: '#e3f2fd', transform: 'scale(1.01)', transition: 'all 0.2s' }
                }}
              >
                <TableCell component='th' scope="row">{row.id}</TableCell>
                <TableCell>{row.name}</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{ 
                      margin: '0 5px', 
                      backgroundColor: '#ff9800', 
                      color: '#fff',
                      '&:hover': { backgroundColor: '#fb8c00' } 
                    }}
                    onClick={() => selectedUser({ id: row.id, name: row.name })}
                  >
                    Update
                  </Button>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{ 
                      margin: '0 5px', 
                      backgroundColor: '#f44336', 
                      color: '#fff',
                      '&:hover': { backgroundColor: '#d32f2f' } 
                    }}
                    onClick={() => deleteUser({ id: row.id })}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={3} sx={{ textAlign: 'center', color: '#999', padding: '20px 0' }}>
                No Data Available
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default UsersTable;
