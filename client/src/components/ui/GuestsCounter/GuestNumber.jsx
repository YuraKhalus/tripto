import { useState } from 'react';
import Minus from '../../icons/Minus';
import Plus from '../../icons/Plus';
import styles from './GuestCounter.module.css';
import { Button } from '../Button/Button';

export default function GuestNumber({ label, hint, min = 0, max = 16 }) {
  const [count, setCounter] = useState(0);

  const handleCount = (symbol) => {
    if (count + symbol <= max && count + symbol >= min) {
      setCounter(count + symbol);
    }
  };

  return (
    <>
      <div className={styles.guest_block}>
        <div className="guest_left">
          <div className="guest_description">
            <h3 className={styles.guest_label}>{label}</h3>
            <p className={styles.guest_hint}>{hint}</p>
          </div>
        </div>
        <div className={styles.guest_right}>
          <Button
            size="xm"
            iconOnly={true}
            color="white"
            disabled={count == min ? styles.disabled : null}
            onClick={() => handleCount(-1)}
            className={` ${styles.icon} ${count == min ? styles.disabled : null}`}
          >
            <Minus color={count == min ? 'var(--color-neutral-300)' : 'var(--color-primary-500)'} />
          </Button>
          <span className={styles.guest_number}>{count}</span>
          <Button
            size="xm"
            iconOnly={true}
            color="white"
            disabled={count == max ? styles.disabled : null}
            onClick={() => handleCount(1)}
            className={` ${styles.icon} ${count == max ? styles.disabled : null}`}
          >
            <Plus color={count == max ? 'var(--color-neutral-300)' : 'var(--color-primary-500)'} />
          </Button>
        </div>
      </div>
    </>
  );
}
