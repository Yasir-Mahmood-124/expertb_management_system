import type { Metadata } from 'next';
import PageBanner from '@/components/common/PageBanner';
import Instructors from '@/components/home/Instructors';

export const metadata: Metadata = {
  title: 'Instructors | Expert_b Computer Courses Academy',
  description: 'Meet the instructors at Expert_b Computer Courses Academy.',
};

export default function InstructorsPage() {
  return (
    <>
      <PageBanner title="Our Instructors" crumb="Instructors" />
      <Instructors />
    </>
  );
}
