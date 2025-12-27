import React from 'react';
import styles from './SponsorsItem.module.css';

import type { IListItemProps } from './index';






export function SponsorsItem({ imageSrc, imageAlt }: IListItemProps) {
  const content = (
    <img src={imageSrc} alt={imageAlt} className={styles.logo} />
  );

  return (
    <li className={styles.item}>
      {content}
    </li>
  );


}
