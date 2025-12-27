import React from 'react';
import styles from './TestimonialList.module.css';
import { Card } from './Card/Card';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

export function TestimonialList() {
  const { t } = useTranslation();
  const testimonials = t('sectionTestimonial.testimonials', { returnObjects: true }) as any[];
  
  const testimonialData = [
    {
      id: 1,
      name: testimonials[0].name,
      role: testimonials[0].role,
      text: testimonials[0].text,
      avatar: "https://cdn.dribbble.com/userupload/46034372/file/2d1fb49e3c9a7f765dd4a46558982dea.png?resize=752x&vertical=center",
      special: true,
      location: testimonials[0].location,
      rating: { href: "/", alt: `star rating` }
    },
    {
      id: 2,
      name: testimonials[1].name,
      role: testimonials[1].role,
      text: testimonials[1].text,
      avatar: "https://this-person-does-not-exist.com/img/avatar-gen47045bae54a106a6fdb1ad4ea889a7ef.jpg",
      special: true,
      location: testimonials[1].location,
      rating: { href: "/", alt: `star rating` }
    },
    {
      id: 3,
      name: testimonials[2].name,
      role: testimonials[2].role,
      text: testimonials[2].text,
      avatar: "https://this-person-does-not-exist.com//img/avatar-gen69d13cd644b05f8708ba34e19ef6972a.jpg",
      special: true,
      location: testimonials[2].location,
      rating: { href: "/", alt: `star rating` }
    },
  ];

  return (
    <>
      <Swiper
        className={styles.list}
        modules={[Navigation, Pagination, Scrollbar, A11y]}
        spaceBetween={50}
        slidesPerView={3}
        pagination={{ clickable: true }}
        breakpoints={{
          320: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 3,
          },
          1152: {
            enabled: false,
          }
        }}
      >
        {testimonialData.map((testimonial) => (
          <SwiperSlide className={styles.slide} key={testimonial.id}>
            <Card special={testimonial.special} testimonial={testimonial} />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}

