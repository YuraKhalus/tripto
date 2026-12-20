import { ButtonSection } from './sections/ButtonSection/ButtonSection.jsx';
import { HeaderSection } from './sections/HeaderSection/HeaderSection.jsx';
import { SpinnerSection } from './sections/SpinnerSection/SpinnerSection.jsx';
import styles from './UiPage.module.css';
import CalendarSection from './sections/CalenarSection/CalendarSection.jsx';
import DateRangePickerSection from './sections/DateRangePickerSection/DateRangePickerSection.jsx';
import GuestsCounterSection from './sections/GuestCounterSection/GuestsCounterSection.jsx';

export function UiPage() {
  return (
    <div className={styles.page}>
      <h1>UI-компоненти</h1>
      <ButtonSection />
      <SpinnerSection />
      <HeaderSection />
      <CalendarSection />
      <DateRangePickerSection />
      <GuestsCounterSection />
    </div>
  );
}
