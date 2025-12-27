import React from 'react';
import styles from './DownloadList.module.css';


export function DownloadList() {
  return (
    <ul className={styles.list}>
      <li className={styles.item}><a href="#"><img className={styles.img} src="/src/assets/img/apple-black-logo.svg" alt="Download for Apple" /></a></li>
      <li className={styles.item}><a href="#"><img className={styles.img} src="/src/assets/img/windows-logo.svg" alt="Download for Windows" /></a></li>
      <li className={styles.item}><a href="#"><img className={styles.img} src="/src/assets/img/android-logo.svg" alt="Download for Android" /></a></li>
    </ul>
  );
}
