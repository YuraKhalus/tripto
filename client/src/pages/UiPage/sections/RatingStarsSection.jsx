import RatingStars from "../../../components/ui/RatingStars/RatingStars"

export default function RatingStarsSection() {
    
    return (
        <>
            <RatingStars value={0} starsFiling='full'/>
            <RatingStars value={1} starsFiling='full'/>
            <RatingStars value={2} starsFiling='full'/>
            <RatingStars value={3} starsFiling='full'/>
            <RatingStars value={4} starsFiling='full'/>
            <RatingStars value={5} starsFiling='full'/>
        </>
    )
}