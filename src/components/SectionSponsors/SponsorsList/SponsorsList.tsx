import React from 'react';
import styles from './SponsorsList.module.css';
import type { ISponsorsListProps, IListItemProps } from './index';




export function SponsorsList({ children }: ISponsorsListProps) {
  return (
    <ul >
      {children}
    </ul>
  );
}


SponsorsList.Item = function ListItem({ imageSrc, imageAlt, className }: IListItemProps) {
  const content = (
    <img src={imageSrc} alt={imageAlt} className={"string" + " "  + {className}} />
  );

  return (
    <li className={styles.item}>
      {content}
    </li>
  );


}