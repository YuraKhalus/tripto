import { useState } from 'react';
import DateRangePicker from '../../../../components/ui/DateRangePicker/DateRangePicker';
import { Button } from '../../../../components/ui/Button/Button';
import { Frame } from '../../Frame/Frame';

export default function DateRangePickerSection() {
  const [isClosed, setIsClosed] = useState(true);
  return (
    <div>
      <Frame title="Date Range Picker">
        <Button size="sm" onClick={() => setIsClosed(!isClosed)}>
          Choose Your Date
        </Button>
        <DateRangePicker isClosed={isClosed} onClick={() => setIsClosed(!isClosed)} />
      </Frame>{' '}
    </div>
  );
}
