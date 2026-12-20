import { useState } from 'react';
import GuestsCounter from '../../../../components/ui/GuestsCounter/GuestsCounter';
import { Button } from '../../../../components/ui/Button/Button';
import { Frame } from '../../Frame/Frame';

export default function GuestsCounterSection() {
  const [isClosed, setIsClosed] = useState(true);
  return (
    <Frame title="Guest Counter">
      <Button size="sm" onClick={() => setIsClosed(!isClosed)}>
        Select Your Guests
      </Button>
      <GuestsCounter isClosed={isClosed} onClick={() => setIsClosed(!isClosed)} />
    </Frame>
  );
}
