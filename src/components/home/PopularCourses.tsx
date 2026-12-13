'use client';
import Link from 'next/link';
import { Box, Container, Button } from '@mui/material';
import SectionTitle from '@/components/common/SectionTitle';
import CourseCard from '@/components/common/CourseCard';
import { courses } from '@/data/home';
import { sectionPy } from '@/theme/layout';

export default function PopularCourses() {
  return (
    <Box sx={{ py: sectionPy, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <SectionTitle label="Our programs" title="Explore Our Popular Courses" />
        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
          {courses.map((c) => <CourseCard key={c.slug} course={c} />)}
        </Box>
        <Box sx={{ textAlign: 'center', mt: 5 }}>
          <Button variant="contained" size="large" component={Link} href="/courses">View all courses</Button>
        </Box>
      </Container>
    </Box>
  );
}
