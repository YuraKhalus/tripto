import { Spinner } from '../Spinner/Spinner.jsx';
import styles from './Button.module.css';

export function Button({
 variant = 'primary', color = 'blue', size = 'md',
 loading = false, iconOnly = false,
 type = 'button', disabled, className = '', children, ...rest
}) {
 const cls = [
 styles.button, styles[variant], styles[color], styles[size],
 iconOnly && styles.iconOnly,
 loading && styles.loading,
 className,
 ].filter(Boolean).join(' ');
 return (
 <button type={type} className={cls}
 disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
 {loading ? <Spinner size="sm" /> : children}
 </button>
 );
}