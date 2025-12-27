import React from 'react';
import styles from './heroimg.module.css';

export function HeroImg() {
  return (
    <img className={styles.img} src="https://cdn.dribbble.com/userupload/46115888/file/f59343e211c44bc98d56ec1625f7838b.png?resize=752x&vertical=center" alt="hero picture"></img>
  );
}
