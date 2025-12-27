import React from 'react';
import styles from './img.module.css';

export function Img() {
  return (
    <img className={styles.img} src="https://cdn.dribbble.com/userupload/18882886/file/original-b6e3356eaf21f63246dff8646f546948.png?resize=752x&vertical=center" alt="Example of custom use" />
  );
}
