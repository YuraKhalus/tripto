import { Spinner } from '../Spinner/Spinner.jsx';
import styles from './Button.module.css';

// Розмір спінера під висоту кнопки (20 · 24 · 32 · 40 · 48 · 56)
const SPINNER_SIZE = { xxxs: 12, xxs: 16, xs: 20, sm: 20, md: 24, lg: 24 };

// ...rest — усе інше (onClick, aria-label, form…) іде прямо в <button>.
export function Button({
  variant = 'primary',
  color = 'blue',
  size = 'md',
  loading = false,
  iconOnly = false,
  pill = false, // форма пігулки — для чипів-перемикачів («Exact Date», «± 1 Day»)
  startIcon,
  endIcon,
  type = 'button', // не 'submit' за замовчуванням: інакше кнопка у формі випадково її відправить
  disabled = false,
  className = '',
  children,
  ...rest
}) {
  const classes = [
    styles.button,
    styles[variant],
    styles[color],
    styles[size],
    iconOnly && styles.iconOnly,
    pill && styles.pill,
    loading && styles.loading,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {/* Вміст не прибираємо, а ховаємо — кнопка під час завантаження не змінює ширину */}
      <span className={styles.content}>
        {startIcon}
        {children}
        {endIcon}
      </span>
      {loading && (
        <span className={styles.spinner}>
          <Spinner size={SPINNER_SIZE[size]} />
        </span>
      )}
    </button>
  );
}
