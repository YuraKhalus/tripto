import { UserIcon } from '../../icons/UserIcon';
import styles from './Avatar.module.css';

/** src - посилання на аватар(якщо є)
 *  name - ім'я користувача(якщо є)
 *  size: sm | md | lg | xl - розмір аватару (default: md)*/

export function Avatar({ size = 'md', name = '', src = '' }) {
  const trimmedSrc = src?.trim() ?? '';
  const trimmedName = name?.trim() ?? '';
  return (
    <div className={`${styles.avatar} ${styles[size]}`}>
      {trimmedSrc ? (
        <img src={trimmedSrc} alt={trimmedName || 'Avatar'} />
      ) : trimmedName ? (
        trimmedName.charAt(0).toUpperCase()
      ) : (
        <UserIcon />
      )}
    </div>
  );
}
