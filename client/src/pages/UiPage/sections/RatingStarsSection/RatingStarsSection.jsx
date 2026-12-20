import RatingStars from "../../../../components/ui/RatingStars/RatingStars"
import { Frame } from "../../Frame/Frame"


export function RatingStarsSection() {
    
    return (
        <Frame title='Rating Stars'>
            <RatingStars value={0} starsFiling='full'/>
            <RatingStars value={1} starsFiling='full'/>
            <RatingStars value={2} starsFiling='full'/>
            <RatingStars value={3} starsFiling='full'/>
            <RatingStars value={4} starsFiling='full'/>
            <RatingStars value={5} starsFiling='full'/>
        </Frame>
    )
}