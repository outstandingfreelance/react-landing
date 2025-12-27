import React from 'react';
import styles from './SectionSponsors.module.css';
import { Title } from './Title/Title';
import { SponsorsList } from './SponsorsList/SponsorsList';
import { SponsorsItem } from './SponsorsList/SponsorsItem/SponsorsItem';


export function SectionSponsors() {
  return (
    <section className={styles.section}>
      <Title />
      <SponsorsList>
        <SponsorsItem imageSrc="/src/assets/img/Apple.svg" imageAlt="Apple company logo"/>
        <SponsorsItem imageSrc="/src/assets/img/Microsoft.svg" imageAlt="Microsoft company logo"/>
        <SponsorsItem imageSrc="/src/assets/img/Slack.svg" imageAlt="Slack company logo"/>
        <SponsorsItem imageSrc="/src/assets/img/Google.svg" imageAlt="Google company logo"/>
      </SponsorsList>
    </section>
  );
}
