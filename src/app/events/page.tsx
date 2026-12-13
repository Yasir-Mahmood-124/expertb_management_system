import type { Metadata } from 'next';
import { Box, Container } from '@mui/material';
import PageBanner from '@/components/common/PageBanner';
import EventsGallery from '@/components/events/EventsGallery';

export const metadata: Metadata = {
  title: 'Events | Expert_b Computer Courses Academy',
  description: 'Photos from our academy events, seminars, workshops and ceremonies.',
};

export default function EventsPage() {
  return (
    <>
      <PageBanner title="Our Events" crumb="Events" />
      <Box sx={{ py: 10 }}>
        <Container maxWidth="lg">
          <EventsGallery />
        </Container>
      </Box>
    </>
  );
}
