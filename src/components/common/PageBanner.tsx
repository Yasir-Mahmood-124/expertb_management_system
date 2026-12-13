'use client';
import Link from 'next/link';
import { Box, Container, Typography, Stack } from '@mui/material';
import { palette } from '@/theme/palette';

type Props = { title: string; crumb: string };

export default function PageBanner({ title, crumb }: Props) {
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        color: 'white',
        textAlign: 'center',
        py: { xs: 7, md: 12 },
        background: `linear-gradient(115deg, ${palette.bgDark} 0%, ${palette.primaryDark} 60%, ${palette.primary} 100%)`,
      }}
    >
      <Box sx={{ position: 'absolute', top: -100, right: -80, width: 340, height: 340, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.07)' }} />
      <Box sx={{ position: 'absolute', bottom: -140, left: -60, width: 300, height: 300, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.14)' }} />
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Stack direction="row" spacing={1} sx={{ justifyContent: 'center', mb: 2, fontSize: 14, fontWeight: 600 }}>
          <Box component={Link} href="/" sx={{ color: 'white', textDecoration: 'none', opacity: 0.85, '&:hover': { opacity: 1 } }}>Home</Box>
          <Box component="span" sx={{ opacity: 0.6 }}>/</Box>
          <Box component="span">{crumb}</Box>
        </Stack>
        <Typography variant="h1" sx={{ fontSize: { xs: '2rem', sm: '2.8rem', md: '3.6rem' } }}>{title}</Typography>
      </Container>
    </Box>
  );
}
