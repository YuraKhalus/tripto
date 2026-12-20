import Plus from '../../icons/Plus';
import GuestNumber from './GuestNumber';
import styles from './GuestCounter.module.css';
import Cross from '../../icons/Cross';
import { Button } from '../Button/Button';

export default function GuestsCounter({ min = 0, max = 16, isClosed, onClick }) {
  return (
    <>
      <div className={isClosed ? styles.closed : styles.guests_wrapper}>
        <div className={styles.guests}>
          <div className={styles.guests_block}>
            <GuestNumber min={min} max={max} label="Adults" hint="Age +17" />
            <GuestNumber min={min} max={max} label="Children" hint="Age 0 to 17" />
            <GuestNumber min={min} max={max} label="Pets" />
          </div>
          <Button size="sm" className={styles.addRoom}>
            <Plus color="var(--color-primary-500)" />
            <span>Add Room</span>
          </Button>

          <div onClick={onClick} className={styles.cross}>
            <Cross size={20} />
          </div>
        </div>
      </div>
    </>
  );
}
