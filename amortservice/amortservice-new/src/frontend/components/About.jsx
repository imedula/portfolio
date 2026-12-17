import React from 'react';
import { Box, Typography, Button } from '@mui/material';

export default function About({ onClose }) {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>ჩვენს შესახებ</Typography>
      <Typography variant="body1" paragraph>
        აქ შეიძლება აღწეროთ თქვენი კომპანია, მისია და ღირებულებები.
      </Typography>
      <Button variant="contained" onClick={onClose}>დახურვა</Button>
    </Box>
  );
}
