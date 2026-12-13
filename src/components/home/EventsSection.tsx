'use client';
import Link from 'next/link';
import { Box, Container, Button } from '@mui/material';
import SectionTitle from '@/components/common/SectionTitle';
import EventsGallery from '@/components/events/EventsGallery';
import { palette } from '@/theme/palette';
import { sectionPy } from '@/theme/layout';

export default function EventsSection() {
  return (
    <Box sx={{ py: sectionPy, bgcolor: palette.bgSoft }}>
      <Container maxWidth="lg">
        <SectionTitle label="Our events" title="Moments from Our Institute Events" />
        <EventsGallery limit={6} />
        <Box sx={{ textAlign: 'center', mt: 5 }}>
          <Button variant="contained" size="large" component={Link} href="/events">View all events</Button>
        </Box>
      </Container>
    </Box>
  );
}
