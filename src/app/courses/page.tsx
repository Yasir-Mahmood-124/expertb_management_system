import type { Metadata } from 'next';
import PageBanner from '@/components/common/PageBanner';
import CoursesList from '@/components/courses/CoursesList';

export const metadata: Metadata = {
  title: 'Explore Courses | Expert_b Computer Courses Institute',
  description: 'Browse courses in graphic design, AI, digital marketing, web development, Excel, UI/UX, forex trading, Python and freelancing.',
};

export default function CoursesPage() {
  return (
    <>
      <PageBanner title="Explore Courses" crumb="Courses" image={{ src: '/images/events/event-1/img3.jpg', focus: 'center 40%' }} />
      <CoursesList />
    </>
  );
}
