'use client';
import { Box, Container, Typography } from '@mui/material';
import { stats } from '@/data/home';

export default function Stats() {
  return (
    <Box sx={{ bgcolor: 'secondary.main', color: 'white', py: { xs: 5, md: 7 } }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gap: { xs: 3, md: 4 }, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
          {stats.map((s) => (
            <Box
              key={s.label}
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
                justifyContent: 'center',
                gap: { xs: 1, sm: 2 },
                textAlign: { xs: 'center', sm: 'left' },
              }}
            >
              <s.icon sx={{ fontSize: { xs: 36, sm: 48 }, color: 'primary.main' }} />
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: '1.6rem', sm: '2.125rem' } }}>{s.value}</Typography>
                <Typography variant="body2" sx={{ opacity: 0.75 }}>{s.label}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
