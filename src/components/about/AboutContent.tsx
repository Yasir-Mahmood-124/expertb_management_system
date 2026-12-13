'use client';
import Link from 'next/link';
import { Box, Container, Typography, Paper, Button, Stack } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import ComputerIcon from '@mui/icons-material/Computer';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import WorkIcon from '@mui/icons-material/Work';
import TranslateIcon from '@mui/icons-material/Translate';
import SectionTitle from '@/components/common/SectionTitle';
import SafeImage from '@/components/common/SafeImage';
import { allCourses } from '@/data/courses';
import { site } from '@/data/site';
import { palette } from '@/theme/palette';
import { sectionPy } from '@/theme/layout';

const features = [
  { icon: LaptopMacIcon, title: 'Online and in-person classes', text: 'Join from home or attend at our institute in Kasur.' },
  { icon: ComputerIcon, title: 'Modern computer lab', text: 'Practice on up-to-date computers during every class.' },
  { icon: WorkspacePremiumIcon, title: 'Certified courses', text: 'Receive a certificate when you complete a course.' },
  { icon: WorkIcon, title: 'Job support', text: 'We help students after completion to find work.' },
  { icon: TranslateIcon, title: 'English and Urdu', text: 'Lessons are explained in the language you are comfortable with.' },
];

export default function AboutContent() {
  return (
    <>
      <Box sx={{ py: sectionPy }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'grid', gap: { xs: 4, md: 6 }, alignItems: 'center', gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' } }}>
            <Box>
              <SectionTitle center={false} label="Who we are" title={site.name} />
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.9, mb: 2 }}>
                {site.name} is a computer training institute in Kasur, Pakistan, near Cheeziuos Restaurant on Service Road, Main Ferozepur Road. We teach practical digital skills through online and in-person classes in English and Urdu.
              </Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.9 }}>
                The academy is led by its CEO and founder, {site.ceo}. Our goal is simple: give students skills they can use to work, freelance or start their own business.
              </Typography>
            </Box>
       <Paper sx={{ overflow: 'hidden', boxShadow: '0 12px 40px rgba(0,0,0,0.12)', maxWidth: 420, width: '100%', mx: 'auto' }}>
  <Box sx={{ aspectRatio: '1093 / 1348', bgcolor: 'primary.light' }}>
    <SafeImage
      src="/images/instructors/abid.png"
      alt={site.ceo}
      fallback={<Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><SchoolIcon sx={{ fontSize: 110, color: 'primary.main' }} /></Box>}
    />
  </Box>
  <Box sx={{ p: 3, textAlign: 'center' }}>
    <Typography variant="h6" sx={{ fontWeight: 700 }}>{site.ceo}</Typography>
    <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>CEO and Founder</Typography>
  </Box>
</Paper>
          </Box>
        </Container>
      </Box>

      <Box sx={{ py: sectionPy, bgcolor: palette.bgSoft }}>
        <Container maxWidth="lg">
          <SectionTitle label="What we teach" title="Our Programs" />
          <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' } }}>
            {allCourses.map((c) => (
              <Paper key={c.slug} variant="outlined" sx={{ p: 3, display: 'flex', gap: 2 }}>
                <c.icon sx={{ fontSize: 36, color: 'primary.main' }} />
                <Box>
                  <Typography sx={{ fontWeight: 700, mb: 0.5 }}>{c.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>{c.summary}</Typography>
                </Box>
              </Paper>
            ))}
          </Box>
        </Container>
      </Box>

      <Box sx={{ py: sectionPy }}>
        <Container maxWidth="lg">
          <SectionTitle label="Why choose us" title="Learning That Leads to Work" />
          <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' } }}>
            {features.map((f) => (
              <Paper key={f.title} sx={{ p: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                <f.icon sx={{ fontSize: 40, color: 'primary.main', mb: 1.5 }} />
                <Typography sx={{ fontWeight: 700, mb: 0.5 }}>{f.title}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>{f.text}</Typography>
              </Paper>
            ))}
          </Box>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: 'primary.main', color: 'white', textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1.5 }}>Early enrollment offers</Typography>
        <Typography sx={{ opacity: 0.92, mb: 3 }}>
            Selected batches have offered up to 30% off course fees and 50% off registration for early enrollees. Contact us to ask about the current batch.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'center' }}>
            <Button variant="contained" size="large" component={Link} href="/contact" sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: '#f3f3f3' } }}>
              Contact Us
            </Button>
          </Stack>
        </Container>
      </Box>
    </>
  );
}
