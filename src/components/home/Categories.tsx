'use client';
import Link from 'next/link';
import { Box, Container, Typography } from '@mui/material';
import SectionTitle from '@/components/common/SectionTitle';
import { categories } from '@/data/home';
import { sectionPy } from '@/theme/layout';

export default function Categories() {
  return (
    <Box sx={{ py: sectionPy, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <SectionTitle label="Courses" title="Our Training Programs" />
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(4, 1fr)' } }}>
          {categories.map((c) => (
            <Box
              key={c.name}
              component={Link}
              href="/courses"
              sx={{
                p: { xs: 2, sm: 3 },
                textAlign: 'center',
                textDecoration: 'none',
                color: 'text.primary',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 3,
                transition: 'background-color .2s, color .2s',
                '@media (hover: hover)': { '&:hover': { bgcolor: 'primary.main', color: 'white', '& svg': { color: 'white' } } },
                '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2 },
              }}
            >
              <c.icon sx={{ fontSize: { xs: 36, sm: 44 }, color: 'primary.main', mb: 1 }} />
              <Typography sx={{ fontWeight: 600, fontSize: { xs: 13, sm: 14 }, minHeight: 40 }}>{c.name}</Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
