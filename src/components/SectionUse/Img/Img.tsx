import React from 'react';
import styles from './img.module.css';

export function Img() {
  return (
    <img className={styles.img} src="https://cdn.dribbble.com/userupload/16072277/file/original-e9bfdcca292402e0a0e519acac80306d.jpg?resize=752x&vertical=center" alt="Picture showing the use-cases" />
  );
}
