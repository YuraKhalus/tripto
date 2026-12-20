import { useState } from 'react';
import DateRangePicker from '../../../../components/ui/DateRangePicker/DateRangePicker';
import { Button } from '../../../../components/ui/Button/Button';
import { Frame } from '../../Frame/Frame';
import styles from './DateRangePickerSection.module.css';

export default function DateRangePickerSection() {
  const [isClosed, setIsClosed] = useState(true);
  return (
    <div className={styles.marginBox}>
      <Frame title="Date Range Picker">
        <Button size="sm" onClick={() => setIsClosed(!isClosed)}>
          Choose Your Date
        </Button>
        <DateRangePicker isClosed={isClosed} onClick={() => setIsClosed(!isClosed)} />
      </Frame>{' '}
    </div>
  );
}
