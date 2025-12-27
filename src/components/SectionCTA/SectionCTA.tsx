import React from 'react';
import styles from './SectionCTA.module.css';
import { Title } from './Title';
import { Desc } from './Desc';
import { Button } from './Button';
import { Link } from './Link';
import { DownloadList } from './DownloadList';

export function SectionCTA() {
  return (
    <section className={styles.section}>
       <Title />
       <Desc />
       <Button />
       <Link />
       <DownloadList />
    </section>
  );
}
