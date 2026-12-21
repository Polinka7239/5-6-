import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        Rick & Morty Wiki
      </Link>
      <nav className={styles.nav}>
        <Link to="/" className={styles.link}>Главная</Link>
        <Link to="/characters" className={styles.link}>Персонажи (API)</Link>
        <Link to="/about" className={styles.link}>О проекте</Link>
      </nav>
    </header>
  );
}

export default Header;