import styles from './SectionPricings.module.css';
import PricingsCard from './PricingsCard/PricingCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import { PricingsTitle } from './PricingsTitle/PricingsTitle';
import { PricingsDesc } from './PricingsDesc/PricingsDesc';
import { useTranslation } from 'react-i18next';

export function SectionPricings() {
  const { t } = useTranslation();
  
  return (
    <section className={styles.section}>
      <PricingsTitle />
      <PricingsDesc />

      <Swiper
        modules={[Navigation, Pagination, Scrollbar, A11y]}
        spaceBetween={50}
        slidesPerView={1}
        navigation={true}
        pagination={{ clickable: true }}
        scrollbar={false}
        initialSlide={1}
        observeParents={true}
        observer={true}
        breakpoints={
          {
            320: { slidesPerView: 1 },
            768: { slidesPerView: 3 },
            1152: { enabled: false }
          }
        }
      >

        <SwiperSlide>
          <PricingsCard
            title={t('sectionPricings.plans.free.name')}
            price="$0"
            description={t('sectionPricings.plans.free.description')}
            features={t('sectionPricings.plans.free.features', { returnObjects: true }) as string[]}
            buttonText={t('sectionPricings.plans.free.button')}
            buttonhref="#"
          />

        </SwiperSlide>

        <SwiperSlide>
          <PricingsCard
            isPopular
            title={t('sectionPricings.plans.pro.name')}
            price="$11.99"
            description={t('sectionPricings.plans.pro.description')}
            features={t('sectionPricings.plans.pro.features', { returnObjects: true }) as string[]}
            buttonText={t('sectionPricings.plans.pro.button')}
            buttonhref="#"
          />

        </SwiperSlide>

        <SwiperSlide>
          <PricingsCard
            title={t('sectionPricings.plans.business.name')}
            price="$49.99"
            description={t('sectionPricings.plans.business.description')}
            features={t('sectionPricings.plans.business.features', { returnObjects: true }) as string[]}
            buttonText={t('sectionPricings.plans.business.button')}
            buttonhref="#"
          />
        </SwiperSlide>
      </Swiper>
    </section>
  );
}
