import Star from "../../icons/Star";
import styles from './RatingStars.module.css'

export default function RatingStars({value, size = 'sm', starsFiling = 'classic'}) {
    const stars = Math.min(5, Math.max(0, Math.round(+value)))
    const starsElements = []
    const sizeRating = size === 'md' ? 20 : 18

    for (let i = 0; i < 5; i++) {
        if (i < stars) {
            starsElements.push(<Star key={i} className={styles.active} size={sizeRating}/>)
            continue;
        }

        if (starsFiling === 'full') {
            starsElements.push(<Star key={i} size={sizeRating}/>)
        }
    }

    return (
        <div className={`${styles.stars}`} aria-label={`Рейтинг ${stars} з 5`}>
            {starsElements}
        </div>
    )
}