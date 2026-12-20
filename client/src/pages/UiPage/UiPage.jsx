import { ButtonSection } from './sections/ButtonSection/ButtonSection.jsx';
import { SpinnerSection } from './sections/SpinnerSection/SpinnerSection.jsx';
import CalendarSection from './sections/CalenarSection/CalendarSection.jsx';
import DateRangePickerSection from './sections/DateRangePickerSection/DateRangePickerSection.jsx';
import GuestsCounterSection from './sections/GuestCounterSection/GuestsCounterSection.jsx';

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
