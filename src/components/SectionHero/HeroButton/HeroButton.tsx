import React from 'react';
import styles from './herobutton.module.css';


interface UniversalButton{
  children:string;
}

export function HeroButton({children}:UniversalButton) {
  return (
    <button className={styles.button}>
      {children}
    </button>
  );
}
