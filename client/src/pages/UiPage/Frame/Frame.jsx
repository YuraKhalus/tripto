import styles from './Frame.module.css';

// Рамка для вітрини на /ui
// фіолетова назва з ❖ над пунктирною рамкою. Лише для сторінки /ui, не для сайту.
export function Frame({ title, children }) {
  return (
    <figure className={styles.frame}>
      <figcaption className={styles.title}>
        <span aria-hidden="true">❖</span> {title}
      </figcaption>
      <div className={styles.box}>{children}</div>
    </figure>
  );
}
