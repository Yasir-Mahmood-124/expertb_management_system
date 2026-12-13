'use client';
import { Box, Container, Typography, Card, CardContent, Avatar, Stack } from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import SectionTitle from '@/components/common/SectionTitle';
import { testimonials } from '@/data/home';
import { sectionPy } from '@/theme/layout';

export default function Testimonials() {
  return (
    <Box sx={{ py: sectionPy, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <SectionTitle label="Testimonials" title="Our Successful Students" />
        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
          {testimonials.map((t, idx) => {
            const featured = idx === 1;
            return (
              <Card key={t.name} sx={{ bgcolor: featured ? 'primary.main' : 'background.paper', color: featured ? 'white' : 'text.primary' }}>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mb: 2 }}>
                    <Avatar sx={{ bgcolor: featured ? 'white' : 'primary.light', color: 'primary.main', fontWeight: 700 }}>
                      {t.name[0]}
                    </Avatar>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography sx={{ fontWeight: 700 }}>{t.name}</Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>{t.role}</Typography>
                    </Box>
                    <FormatQuoteIcon sx={{ ml: 'auto !important', fontSize: 36, opacity: 0.4 }} />
                  </Stack>
                  <Typography variant="body2" sx={{ opacity: 0.9, lineHeight: 1.8 }}>{t.text}</Typography>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
