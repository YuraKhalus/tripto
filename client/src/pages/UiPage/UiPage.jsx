import { ButtonSection } from './sections/ButtonSection/ButtonSection.jsx';
import FilterSidebarSection from './sections/FilterSidebarSection/FilterSidebarSection.jsx';
import { HeaderSection } from './sections/HeaderSection/HeaderSection.jsx';
import { SpinnerSection } from './sections/SpinnerSection/SpinnerSection.jsx';
import styles from './UiPage.module.css';

export function UiPage() {
  return (
    <div className={styles.page}>
      <h1>UI-компоненти</h1>
      <ButtonSection />
      <SpinnerSection />
      <HeaderSection />
      <FilterSidebarSection />
    </div>
  );
}
