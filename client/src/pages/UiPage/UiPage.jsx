import { ButtonSection } from './sections/ButtonSection/ButtonSection.jsx';
import { HeaderSection } from './sections/HeaderSection/HeaderSection.jsx';
import { SpinnerSection } from './sections/SpinnerSection/SpinnerSection.jsx';

export function UiPage() {
  return (
    <div>
      <h1>UI-компоненти</h1>
      <ButtonSection />
      <SpinnerSection />
      <HeaderSection />
    </div>
  );
}
