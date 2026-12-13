import type { Metadata } from 'next';
import PageBanner from '@/components/common/PageBanner';
import Instructors from '@/components/home/Instructors';

export const metadata: Metadata = {
  title: 'Instructors | Expert_b Computer Courses Institute',
  description: 'Meet the instructors at Expert_b Computer Courses Institute.',
};

export default function InstructorsPage() {
  return (
    <>
      <PageBanner title="Our Instructors" crumb="Instructors" image={{ src: '/images/events/event-1/img4.jpg', focus: 'center 45%' }} />
      <Instructors />
    </>
  );
}
