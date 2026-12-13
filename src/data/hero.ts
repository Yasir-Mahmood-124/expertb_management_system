export type HeroSlide = {
  /** Path under /public. */
  image: string;
  /** Describes the photo for screen readers. */
  alt: string;
  /** CSS object-position, used to keep faces in frame when the photo is cropped. */
  focus?: string;
  label: string;
  title: string;
  text: string;
};

export const heroSlides: HeroSlide[] = [
  {
    image: '/images/hero/students-seminar.jpg',
    alt: 'Students attending a seminar at Expert_b Computer Courses Institute',
    focus: 'center 35%',
    label: 'Welcome to Expert_b',
    title: 'Learn Practical Computer Skills in Kasur',
    text: 'Graphic design, web development, digital marketing, freelancing and more, taught in English and Urdu by instructors who do the work every day.',
  },
  {
    image: '/images/hero/students-class.jpg',
    alt: 'Students listening during a class at Expert_b',
    focus: 'center 40%',
    label: 'Online and in-person classes',
    title: 'Hands-On Training with Expert Instructors',
    text: 'Practice on real projects in every class, with instructors who answer your questions and review your work.',
  },
  {
    image: '/images/hero/certificates-girls.jpg',
    alt: 'Female students holding their Expert_b course certificates',
    focus: 'center 30%',
    label: 'Certified courses',
    title: 'Earn a Certificate When You Complete Your Course',
    text: 'Finish your course and project work to receive an Expert_b certificate you can add to your CV.',
  },
  {
    image: '/images/hero/certificates-boys.jpg',
    alt: 'Male students holding their course certificates at a ceremony',
    focus: 'center 30%',
    label: 'Our graduates',
    title: 'Join Our Growing Community of Graduates',
    text: 'Every batch ends with a certificate ceremony. Enroll today and your batch could be next.',
  },
];
