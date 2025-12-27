import React from 'react';
import styles from './managementbutton.module.css';


interface UniversalButton{
  children:string;
}

export function ManagementButton({children}:UniversalButton) {
  return (
    <button className={styles.button}>
      {children}
    </button>
  );
}
