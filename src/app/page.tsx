import Hero from '@/components/home/Hero';
import WhyLearn from '@/components/home/WhyLearn';
import Stats from '@/components/home/Stats';
import PopularCourses from '@/components/home/PopularCourses';
import Categories from '@/components/home/Categories';
import Instructors from '@/components/home/Instructors';
import Testimonials from '@/components/home/Testimonials';
import EventsSection from '@/components/home/EventsSection';
import Faq from '@/components/home/Faq';
import Newsletter from '@/components/home/Newsletter';

export default function Home() {
  return (
    <>
      <Hero />
      <WhyLearn />
      <Stats />
      <PopularCourses />
      <Categories />
      <Instructors />
      <Testimonials />
      <EventsSection />
      <Faq />
      <Newsletter />
    </>
  );
}
