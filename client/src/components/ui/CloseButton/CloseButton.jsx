import { CrossIcon } from '../../icons/CrossIcon';
import styles from './CloseButton.module.css';

/** onClick - функція, що виконується при натисканні
 *  size: sm | md | lg - розмір кнопки
 *  label - aria-label кнопки */
export function CloseButton({ onClick, size = 'md', label = 'Закрити' }) {
  return (
    <button
      type="button"
      className={`${styles[size]} ${styles['close-btn']}`}
      aria-label={label?.trim() || 'Закрити'}
      onClick={onClick}
    >
      <CrossIcon />
    </button>
  );
}
