import RatingStarsSection from "./sections/RatingStarsSection"
import RatingScoreSection from "./sections/RatingScoreSection"
import FavoriteButtonSections from "./sections/FavoriteButtonSection"
import PropertyCardSection from "./sections/PropertyCardSection"
import SortDropdownSection from "./sections/SortDropdownSection"



export function UiPage() {
    return (<>
        <RatingStarsSection/>

        <RatingScoreSection/>

        <FavoriteButtonSections/>
        
        <PropertyCardSection/>

        <SortDropdownSection/>
    </>)
    
}