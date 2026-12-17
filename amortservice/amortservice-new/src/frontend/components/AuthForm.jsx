import React, { useState } from 'react';
import { Modal, Box, TextField, Button, Typography } from '@mui/material';

export default function AuthForm({ type, setOpen, setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    // Здесь можно добавить вызов API для login/register
    setUser({ name: 'Тестовый пользователь', email });
    setOpen(false);
  };

  return (
    <Modal open={true} onClose={() => setOpen(false)}>
      <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', bgcolor: 'white', p: 4, borderRadius: 2, width: 300 }}>
        <Typography variant="h6" gutterBottom>{type === 'login' ? 'ავტორიზაცია' : 'რეგისტრაცია'}</Typography>
        <TextField fullWidth label="Email" margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField fullWidth label="Password" type="password" margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleSubmit}>{type === 'login' ? 'ავტორიზაცია' : 'რეგისტრაცია'}</Button>
      </Box>
    </Modal>
  );
}
