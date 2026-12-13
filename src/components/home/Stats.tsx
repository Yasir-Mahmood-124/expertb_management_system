'use client';
import { Box, Container, Typography } from '@mui/material';
import { stats } from '@/data/home';

export default function Stats() {
  return (
    <Box sx={{ bgcolor: 'secondary.main', color: 'white', py: 7 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
          {stats.map((s) => (
            <Box key={s.label} sx={{ display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'center' }}>
              <s.icon sx={{ fontSize: 48, color: 'primary.main' }} />
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>{s.value}</Typography>
                <Typography variant="body2" sx={{ opacity: 0.75 }}>{s.label}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
