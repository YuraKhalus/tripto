import { ButtonSection } from './sections/ButtonSection/ButtonSection.jsx';
import { SpinnerSection } from './sections/SpinnerSection/SpinnerSection.jsx';
import CalendarSection from './sections/CalendarSection';
import DateRangePickerSection from './sections/DateRangePickerSection';
import GuestsCounterSection from './sections/GuestsCounterSection';

export function UiPage() {
  return (
    <div>
      <h1>UI-компоненти</h1>
      <ButtonSection />
      <SpinnerSection />
      <CalendarSection />
      <DateRangePickerSection />
      <GuestsCounterSection />
    </div>
  );
}
