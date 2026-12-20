import PlusMinus from '../../icons/PlusMinus';
import { Button } from '../Button/Button';
import styles from './DateRangePicker.module.css';

export default function DateRangePickerButton({ text, size, isActive, onClick }) {
  return (
    <Button
      variant="secondary"
      pill={true}
      onClick={onClick}
      className={`${styles.dataRange_changeButton} ${isActive ? styles.active_changeButton : null}`}
    >
      {size ? <PlusMinus size={size} /> : null}
      <span>{text}</span>
    </Button>
  );
}
