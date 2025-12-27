export * from './TestimonialList';


export interface ITestimonial {
  id: number | string;
  name: string;
  role: string;
  text: string;
  avatar: string;
  location: string;
  rating: { href: string, alt: string, value: number };
}


export interface ITestimonialListProps {
  testimonials: ITestimonial[];
}



export const testimonials = [
  {
    id: 1,
    name: "Oberon Shaw",
    role: "Head of Talent Acquisition, North America",
    text: "Taskkey is designed as a collaboration tool for businesses that is a full project management solution.",
    avatar: "https://cdn.dribbble.com/userupload/46034372/file/2d1fb49e3c9a7f765dd4a46558982dea.png?resize=752x&vertical=center",
    special: true,
    location: "MCH",
    rating: { href: "/", alt: `star rating` }
  },
  {
    id: 2,
    name: "Oberon Shaw",
    role: "Head of Talent Acquisition, North America",
    text: "Taskkey is designed as a collaboration tool for businesses that is a full project management solution.",
    avatar: "https://this-person-does-not-exist.com/img/avatar-gen47045bae54a106a6fdb1ad4ea889a7ef.jpg",
    special: true,
    location: "MCH",
    rating: { href: "/", alt: `star rating` }
  },
  {
    id: 3,
    name: "Oberon Shaw",
    role: "Head of Talent Acquisition, North America",
    text: "Taskkey is designed as a collaboration tool for businesses that is a full project management solution.",
    avatar: "https://this-person-does-not-exist.com//img/avatar-gen69d13cd644b05f8708ba34e19ef6972a.jpg",
    special: true,
    location: "MCH",
    rating: { href: "/", alt: `star rating` }
  },

];
