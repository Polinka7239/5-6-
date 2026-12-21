import React, { useState, useEffect } from 'react';
import styles from './Characters.module.css';

function Characters() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = 'https://rickandmortyapi.com' + '/api/character';
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setCharacters(data.results);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Ошибка при загрузке данных:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className={styles.loading}>Загрузка персонажей с сервера...</p>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Персонажи (загружено через API)</h1>
      <div className={styles.grid}>
        {characters.map((char) => (
          <div key={char.id} className={styles.card}>
            <img src={char.image} alt={char.name} className={styles.image} />
            <div className={styles.info}>
              <h3 className={styles.name}>{char.name}</h3>
              <p className={styles.status}>
                Статус: {char.status} • Вид: {char.species}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Characters;