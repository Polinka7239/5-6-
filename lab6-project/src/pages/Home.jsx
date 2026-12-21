import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Добро пожаловать во вселенную Рика и Морти!</h1>
      <p className={styles.text}>
        Это учебное многостраничное приложение на React. Здесь вы можете изучить базу данных персонажей, загружаемую в реальном времени через открытый API.
      </p>
      <Link to="/characters" className={styles.button}>
        Перейти к списку персонажей
      </Link>
    </div>
  );
}

export default Home;