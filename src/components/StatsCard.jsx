import styles from './StatsCard.module.css';

export default function StatsCard({ titulo, valor, variante = 'default' }) {
  return (
    <div className={`${styles.card} ${styles[variante]}`}>
      <span className={styles.valor}>{valor}</span>
      <span className={styles.titulo}>{titulo}</span>
    </div>
  );
}
