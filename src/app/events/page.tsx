import type { Metadata } from 'next';
import { Box, Container } from '@mui/material';
import PageBanner from '@/components/common/PageBanner';
import EventsGallery from '@/components/events/EventsGallery';
import { sectionPy } from '@/theme/layout';

export const metadata: Metadata = {
  title: 'Events | Expert_b Computer Courses Institute',
  description: 'Photos from our institute events, seminars, workshops and ceremonies.',
};

export default function EventsPage() {
  return (
    <>
      <PageBanner title="Our Events" crumb="Events" image={{ src: '/images/events/event-3/img10.jpg', focus: 'center 30%' }} />
      <Box sx={{ py: sectionPy }}>
        <Container maxWidth="lg">
          <EventsGallery />
        </Container>
      </Box>
    </>
  );
}
