import React from 'react';
import styles from './About.module.css';

function About() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>О проекте</h1>
      <p>Данное приложение разработано в рамках лабораторной работы №6.</p>
      <h3>Реализованные требования:</h3>
      <ul className={styles.list}>
        <li>Маршрутизация между 3 страницами (react-router-dom).</li>
        <li>Получение данных со стороннего сервера методом fetch.</li>
        <li>Изолированные стили через CSS-модули (.module.css).</li>
        <li>Разбиение интерфейса на переиспользуемые компоненты (Header и Footer).</li>
        <li>Адаптивная верстка для мобильных устройств с помощью медиа-запросов.</li>
      </ul>
    </div>
  );
}

export default About;