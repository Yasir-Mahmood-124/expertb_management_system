import type { Metadata } from 'next';
import PageBanner from '@/components/common/PageBanner';
import CoursesList from '@/components/courses/CoursesList';
import Categories from '@/components/home/Categories';
import Newsletter from '@/components/home/Newsletter';

export const metadata: Metadata = {
  title: 'Explore Courses | Academy',
  description: 'Browse courses in graphic design, AI, digital marketing, web development, Excel, UI/UX, forex trading, Python and freelancing.',
};

export default function CoursesPage() {
  return (
    <>
      <PageBanner title="Explore Courses" crumb="Courses" />
      <CoursesList />
      <Categories />
      <Newsletter />
    </>
  );
}
