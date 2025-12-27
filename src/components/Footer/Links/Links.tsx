import React from 'react';
import styles from './Links.module.css';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import Select  from 'react-select';
import { options } from './index';

export function Links() {
  const { t, i18n } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState(i18n.language);
  const updateAndSetSelectedLanguage = () => {
    const lang = localStorage.getItem("language") || "";
    i18n.changeLanguage(lang);
    setCurrentLanguage(lang);
  };
  const changeLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    localStorage.setItem('language', e.target.value);
    updateAndSetSelectedLanguage();
  };

  addEventListener("DOMContentLoaded", () => {
    updateAndSetSelectedLanguage();
  });
  
  return (
    <>
      <div className={styles.linksContainer}>
        <Select name="language-select" className={styles.languageSelect} value={options.find(option => option.value === currentLanguage)} onChange={(selected) => selected && changeLanguage({ target: { value: selected.value } } as React.ChangeEvent<HTMLSelectElement>)} options={options} isSearchable={false} styles={{ control: (provided) => ({ ...provided, backgroundColor: 'transparent', border: 'none', width: 'auto', maxWidth: 'auto' }), indicatorSeparator: () => ({ display: 'none' }), singleValue: (provided) => ({ ...provided, padding: 0, color: "var(--custom-white)", width: "auto", maxWidth: "auto", backgroundImage: 'url(/src/assets/img/language-select.svg)', backgroundRepeat: 'no-repeat', backgroundSize: '19px', backgroundPosition: '0 center' }), indicatorsContainer: (provided) => ({ ...provided, position: "absolute", right: "2px" }), option: (provided) => ({ ...provided, backgroundColor: 'var(--secondary-500)', color: "var(--custom-white)", paddingTop: '0px' }), menu: (provided) => ({ ...provided, backgroundColor: 'var(--secondary-500)', border: 'none', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }), menuList: (provided) => ({ ...provided, backgroundColor: 'var(--secondary-500)', padding: 0 }),  }} />
        <ul className={styles.links}>
          <li className={styles.linksItem}>{t('footer.links.termsPrivacy')}</li>
          <li className={styles.linksItem}>{t('footer.links.security')}</li>
          <li className={styles.linksItem}>{t('footer.links.status')}</li>
        </ul >
        <small>©2021 Whitepace LLC.</small>
      </div>

      <ul className={styles.socials}>
        <li className={styles.socialsItem}><a href=""><svg className={styles.socialsIcon} width="9" height="17" viewBox="0 0 9 17" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2.5058 9.41763C2.44316 9.41763 1.06497 9.41763 0.438515 9.41763C0.104408 9.41763 0 9.29234 0 8.97912C0 8.14385 0 7.2877 0 6.45244C0 6.11833 0.12529 6.01392 0.438515 6.01392H2.5058C2.5058 5.95128 2.5058 4.74014 2.5058 4.17633C2.5058 3.34107 2.65197 2.54756 3.06961 1.81671C3.50812 1.06497 4.13457 0.563805 4.92807 0.271462C5.45012 0.0835265 5.97216 0 6.53596 0H8.58237C8.87471 0 9 0.12529 9 0.417633V2.79814C9 3.09049 8.87471 3.21578 8.58237 3.21578C8.01856 3.21578 7.45476 3.21578 6.89095 3.23666C6.32715 3.23666 6.0348 3.50812 6.0348 4.09281C6.01392 4.71926 6.0348 5.32483 6.0348 5.97216H8.45708C8.79118 5.97216 8.91647 6.09745 8.91647 6.43156V8.95824C8.91647 9.29234 8.81207 9.39675 8.45708 9.39675C7.70534 9.39675 6.09745 9.39675 6.0348 9.39675V16.2042C6.0348 16.5592 5.93039 16.6845 5.55452 16.6845C4.67749 16.6845 3.82135 16.6845 2.94432 16.6845C2.63109 16.6845 2.5058 16.5592 2.5058 16.2459C2.5058 14.0534 2.5058 9.48028 2.5058 9.41763Z" fill="#F7F7EE" />
        </svg></a></li>
        <li className={styles.socialsItem}><a href=""><svg className={styles.socialsIcon} width="17" height="14" viewBox="0 0 17 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17 1.63519C16.3678 1.9125 15.6942 2.09631 14.9919 2.18556C15.7144 1.75419 16.2658 1.07631 16.5251 0.25925C15.8514 0.660875 15.1077 0.944563 14.3151 1.10288C13.6754 0.421813 12.7638 0 11.7693 0C9.83981 0 8.28644 1.56613 8.28644 3.48606C8.28644 3.76231 8.30981 4.02794 8.36719 4.28081C5.46975 4.1395 2.90594 2.75081 1.18362 0.635375C0.882937 1.15706 0.706563 1.75419 0.706563 2.397C0.706563 3.604 1.32812 4.67394 2.25463 5.29338C1.69469 5.28275 1.14538 5.12019 0.68 4.86413C0.68 4.87475 0.68 4.88856 0.68 4.90237C0.68 6.596 1.88806 8.00275 3.47225 8.32681C3.18856 8.40438 2.87937 8.44156 2.5585 8.44156C2.33538 8.44156 2.11012 8.42881 1.89869 8.38206C2.35025 9.76225 3.63163 10.7769 5.15525 10.8099C3.9695 11.7374 2.46394 12.2963 0.834063 12.2963C0.54825 12.2963 0.274125 12.2836 0 12.2485C1.54381 13.2441 3.37344 13.8125 5.3465 13.8125C11.7597 13.8125 15.266 8.5 15.266 3.89512C15.266 3.74106 15.2607 3.59231 15.2533 3.44463C15.9449 2.95375 16.5261 2.34069 17 1.63519Z" fill="#F7F7EE" />
        </svg></a></li>
        <li className={styles.socialsItem}><a href=""><svg className={styles.socialsIcon} width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14.9962 14.9997V14.9991H14.9999V9.48052C14.9999 6.78081 14.4246 4.70117 11.3002 4.70117C9.79826 4.70117 8.79033 5.53378 8.37884 6.32313H8.3354V4.95321H5.37305V14.9991H8.45767V10.0247C8.45767 8.71499 8.70344 7.44853 10.3091 7.44853C11.8911 7.44853 11.9147 8.94321 11.9147 10.1087V14.9997H14.9962Z" fill="#F7F7EE" />
          <path d="M0.223633 4.92578H3.35796V14.7765H0.223633V4.92578Z" fill="#F7F7EE" />
          <path d="M1.79104 0C0.802303 0 0 0.798563 0 1.78269C0 2.76683 0.802303 3.58209 1.79104 3.58209C2.77979 3.58209 3.58209 2.76683 3.58209 1.78269C3.58147 0.798563 2.77916 0 1.79104 0V0Z" fill="#F7F7EE" />
        </svg></a></li>
      </ul>
    </>
  );
}
