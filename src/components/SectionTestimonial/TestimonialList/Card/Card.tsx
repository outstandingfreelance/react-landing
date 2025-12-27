import React from 'react';
import styles from './Card.module.css';
import type { ICardProps } from './index';


export function Card({ testimonial, special }: ICardProps) {
  return (
    <div className={(special ? styles.cardSpecial : styles.card)}>
      <div className={styles.logoAndText}>
        <p className={(special) ? styles.textSpecial : styles.text}>{testimonial.text}</p>
        <img className={(special) ? styles.avatarSpecial : styles.avatar} src={testimonial.avatar} />
      </div>
      <img className={(special ? styles.ratingSpecial : styles.rating)} src={testimonial.rating.href} alt={testimonial.rating.alt} />
      <div className={(special) ? styles.testimonialPersonSpecial : styles.testimonialPerson}>
        <h3 className={(special) ? styles.nameSpecial : styles.name}>{testimonial.name}, <span>{testimonial.location}</span></h3>
        <p className={(special) ? styles.roleSpecial : styles.role}>{testimonial.role}</p>
      </div>
    </div>
  );
};

