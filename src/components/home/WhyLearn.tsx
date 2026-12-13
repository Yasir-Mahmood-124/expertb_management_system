'use client';
import { Box, Container, Typography, Paper } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import SectionTitle from '@/components/common/SectionTitle';
import { features } from '@/data/home';
import { sectionPy } from '@/theme/layout';

export default function WhyLearn() {
  return (
    <Box sx={{ py: sectionPy, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gap: { xs: 4, md: 6 }, alignItems: 'center', gridTemplateColumns: { xs: '1fr', md: '1fr 1.2fr' } }}>
          <Box
            sx={{
              height: { xs: 200, sm: 280, md: 460 },
              borderRadius: 4,
              bgcolor: 'primary.light',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <SchoolIcon sx={{ fontSize: { xs: 96, md: 140 }, color: 'primary.main', opacity: 0.8 }} />
          </Box>

          <Box>
            <SectionTitle center={false} label="Learn anything" title="Why Learn Online with Academy" />
            <Box sx={{ display: 'grid', gap: 2 }}>
              {features.map((f) => (
                <Paper key={f.title} variant="outlined" sx={{ p: { xs: 2, sm: 3 }, display: 'flex', gap: { xs: 2, sm: 2.5 }, borderLeft: '4px solid', borderLeftColor: 'primary.main' }}>
                  <f.icon sx={{ fontSize: { xs: 32, sm: 40 }, color: 'primary.main', flexShrink: 0 }} />
                  <Box>
                    <Typography sx={{ fontWeight: 700, mb: 0.5 }}>{f.title}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>{f.text}</Typography>
                  </Box>
                </Paper>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
