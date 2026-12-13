export const site = {
  name: 'Expert_b Computer Courses Institute',
  short: 'Expert_b',
  ceo: 'Abid Rafique',
  phones: ['+92 303 0017672', '0329-614-9633'],
  whatsapp: '923030017672',
  email: 'expertb901@gmail.com',
  address: 'Near Cheeziuos Restaurant, Service Road, Main Ferozepur Road, Kasur 50550, Pakistan',
  social: {
    facebook: 'https://www.facebook.com/share/1KWZEep4z4/',
    instagram: 'https://www.instagram.com/expert_b901',
    linkedin: 'https://www.linkedin.com/company/expertb-computer-institute/',
  },
};

export const telHref = (p: string) => `tel:${p.replace(/[^\d+]/g, '')}`;

/** Opens WhatsApp chat with the institute number and a ready-made message. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

/** Direct WhatsApp link for enrolling. Pass a course title to mention it in the message. */
export const enrollLink = (courseTitle?: string) =>
  whatsappLink(
    courseTitle
      ? `Assalam o Alaikum, I want to enroll in ${courseTitle} at ${site.name}. Please share the details.`
      : `Assalam o Alaikum, I want to enroll at ${site.name}. Please share the details.`
  );
