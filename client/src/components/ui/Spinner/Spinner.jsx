import styles from './Spinner.module.css';

// Колір дуги — від батька через currentColor (у кнопці білий, на сторінці — синій чи темний).
export function Spinner({ size = 40, label = 'Завантаження' }) {
  return (
    <svg className={styles.spinner} width={size} height={size} viewBox="0 0 40 40" role="status" aria-label={label}>
      {/* Товщина 4 з 40 = 1/10 розміру, як у макеті; при size={20} сама стане 2px */}
      <circle className={styles.track} cx="20" cy="20" r="18" strokeWidth="4" />
      {/* pathLength="100" — довжину кола вважаємо за 100, тоді «50 100» = дуга на півкола */}
      <circle
        className={styles.arc}
        cx="20"
        cy="20"
        r="18"
        strokeWidth="4"
        pathLength="100"
        strokeDasharray="50 100"
        strokeLinecap="round"
      />
    </svg>
  );
}
