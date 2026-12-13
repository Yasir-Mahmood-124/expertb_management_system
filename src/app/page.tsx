import Hero from '@/components/home/Hero';
import WhyLearn from '@/components/home/WhyLearn';
import Stats from '@/components/home/Stats';
import PopularCourses from '@/components/home/PopularCourses';
import Instructors from '@/components/home/Instructors';
import Testimonials from '@/components/home/Testimonials';
import EventsSection from '@/components/home/EventsSection';
import Faq from '@/components/home/Faq';

export default function Home() {
  return (
    <>
      <Hero />
      <WhyLearn />
      <Stats />
      <PopularCourses />
      <Instructors />
      <Testimonials />
      <EventsSection />
      <Faq />
    </>
  );
}
