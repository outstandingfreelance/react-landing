import React from 'react';
import styles from './PricingCard.module.css';





interface PricingCardProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  buttonText: string;
  buttonHref: string;
}



const PricingCard: React.FC<PricingCardProps> = ({
  title,
  price,
  description,
  features,
  isPopular,
  buttonText,
  buttonHref,
}) => {

  return (
    <div className={(isPopular) ? styles.popularCard : styles.card} >
      <h3 className={(isPopular) ? styles.popularTitle : styles.title}>{title}</h3>
      <div className={(isPopular) ? styles.popularPrice : styles.price}>{price}</div>
      <p className={(isPopular) ? styles.popularDescription : styles.description}>{description}</p>
      <ul className={(isPopular) ? styles.popularFeatures : styles.features}>
        {Array.isArray(features) && features.map((feature, index) => (
          <li key={index} className={(isPopular) ? styles.popularFeature : styles.feature}>
            {feature}
          </li>
        ))}
      </ul>
      <a href={buttonHref} className={(isPopular) ? styles.popularButton : styles.button}>
        {buttonText}
      </a>
    </div>
  );
};

export default PricingCard;
