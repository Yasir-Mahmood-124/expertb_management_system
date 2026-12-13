'use client';
import { useState, type FormEvent } from 'react';
import { Box, Container, Typography, Paper, InputBase, Button } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { palette } from '@/theme/palette';

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setDone(true);
  };

  return (
    <Box component="section" sx={{ bgcolor: palette.primary, color: 'white', py: { xs: 6, md: 7 } }}>
      <Container maxWidth="md" sx={{ textAlign: 'center' }}>
        <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: '1.5rem', md: '2.125rem' }, textWrap: 'balance' }}>
          Newsletter: stay tuned for new courses
        </Typography>
        <Typography sx={{ opacity: 0.9, mb: 4 }}>New courses, study tips and offers in your inbox twice a month.</Typography>
        {done ? (
          <Typography role="status" sx={{ fontWeight: 600 }}>Thanks, you are subscribed.</Typography>
        ) : (
          <>
            <Paper
              component="form"
              noValidate
              onSubmit={submit}
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: { xs: 1, sm: 0 },
                p: 0.75,
                pl: { sm: 2 },
                maxWidth: 500,
                mx: 'auto',
                borderRadius: 3,
              }}
            >
              <InputBase
                fullWidth
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                inputProps={{ 'aria-label': 'Email address', 'aria-invalid': !!error, 'aria-describedby': error ? 'newsletter-error' : undefined }}
                sx={{ px: { xs: 1.5, sm: 0 }, py: { xs: 1, sm: 0 } }}
              />
              <Button
                type="submit"
                variant="contained"
                endIcon={<SendIcon />}
                sx={{ flexShrink: 0, bgcolor: palette.bgDark, '&:hover': { bgcolor: '#000' } }}
              >
                Subscribe
              </Button>
            </Paper>
            {error && (
              <Typography id="newsletter-error" role="alert" variant="body2" sx={{ mt: 1.5, fontWeight: 600 }}>
                {error}
              </Typography>
            )}
          </>
        )}
      </Container>
    </Box>
  );
}
