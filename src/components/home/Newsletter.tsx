'use client';
import { useState } from 'react';
import { Box, Container, Typography, Paper, InputBase, Button } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { palette } from '@/theme/palette';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = () => {
    if (/^\S+@\S+\.\S+$/.test(email)) setDone(true);
  };

  return (
    <Box sx={{ bgcolor: palette.primary, color: 'white', py: 7 }}>
      <Container maxWidth="md" sx={{ textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Newsletter: stay tuned for new courses</Typography>
        <Typography sx={{ opacity: 0.9, mb: 4 }}>New courses, study tips and offers in your inbox twice a month.</Typography>
        {done ? (
          <Typography sx={{ fontWeight: 600 }}>Thanks, you are subscribed.</Typography>
        ) : (
          <Paper sx={{ display: 'flex', p: 0.75, pl: 2, maxWidth: 500, mx: 'auto', borderRadius: 3 }}>
            <InputBase
              fullWidth
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              inputProps={{ 'aria-label': 'email address' }}
            />
            <Button variant="contained" onClick={submit} endIcon={<SendIcon />} sx={{ bgcolor: palette.bgDark, '&:hover': { bgcolor: '#000' } }}>
              Subscribe
            </Button>
          </Paper>
        )}
      </Container>
    </Box>
  );
}
