import { ButtonSection } from './sections/ButtonSection/ButtonSection.jsx';
import { SpinnerSection } from './sections/SpinnerSection/SpinnerSection.jsx';
import { FavoriteButtonSections } from './sections/FavoriteButtonSection/FavoriteButtonSection.jsx';
import { PropertyCardSection } from './sections/PropertyCardSection/PropertyCardSection.jsx';
import { RatingScoreSection } from './sections/RatingScoreSection/RatingScoreSection.jsx';
import { RatingStarsSection } from './sections/RatingStarsSection/RatingStarsSection.jsx';
import { SortDropdownSection } from './sections/SortDropdownSection/SortDropdownSection.jsx';

export function UiPage() {
  return (
    <div>
      <h1>UI-компоненти</h1>
      <ButtonSection />
      <SpinnerSection />
      <FavoriteButtonSections />
      <PropertyCardSection />
      <RatingScoreSection />
      <RatingStarsSection />
      <SortDropdownSection />
    </div>
  );
}
