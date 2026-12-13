'use client';
import { Box, Container, Typography, Paper, Button } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import PlaceIcon from '@mui/icons-material/Place';
import SectionTitle from '@/components/common/SectionTitle';
import { site, telHref } from '@/data/site';
import { sectionPy } from '@/theme/layout';

export default function ContactContent() {
  const cards = [
    {
      icon: PhoneIcon, title: 'Call us',
      body: site.phones.map((p) => <Button key={p} href={telHref(p)} sx={{ display: 'block', mx: 'auto' }}>{p}</Button>),
    },
    {
      icon: EmailIcon, title: 'Email us',
      body: [<Button key="m" href={`mailto:${site.email}`} sx={{ display: 'block', mx: 'auto', textTransform: 'none', overflowWrap: 'anywhere' }}>{site.email}</Button>],
    },
    {
      icon: PlaceIcon, title: 'Visit us',
      body: [<Typography key="a" variant="body2" sx={{ color: 'text.secondary' }}>{site.address}</Typography>],
    },
  ];

  return (
    <Box sx={{ py: sectionPy }}>
      <Container maxWidth="lg">
        <SectionTitle label="Get in touch" title="Contact Admissions" />
        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
          {cards.map((c) => (
            <Paper key={c.title} sx={{ p: { xs: 3, md: 4 }, textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
              <c.icon sx={{ fontSize: 44, color: 'primary.main', mb: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{c.title}</Typography>
              {c.body}
            </Paper>
          ))}
        </Box>
        <Typography sx={{ textAlign: 'center', color: 'text.secondary', mt: 5 }}>
          Call or message us for current batch schedules and admissions.
        </Typography>
      </Container>
    </Box>
  );
}
