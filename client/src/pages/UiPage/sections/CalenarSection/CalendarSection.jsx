import CalendarMonth from '../../../../components/ui/CalendarMonth/CalendarMonth';
import { Frame } from '../../Frame/Frame';
import styles from './CalendarSection.module.css';

export default function CalendarSection() {
  return (
    <div>
      <Frame title="Monthly View">
        <div className={styles.showcase}>
          <CalendarMonth />
          <CalendarMonth size="sm" />
        </div>
      </Frame>
    </div>
  );
}
