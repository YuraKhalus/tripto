import styles from './RatingScore.module.css'
import getRatingLabel from "../../../utils/rating";

export default function RatingScore({score, reviewsCount, layout, revert = 'default', ratingSize = 'md', ratingClassName = ''}) {

    if (score === null || !Number.isFinite(Number(score))) {
        return null;
    }

    const label = getRatingLabel(+score);

    const classRating = label === 'Excellent' ? styles.excellent : ''

    return (
        <div className={`${styles.guestRatingBadge} ${revert === 'reverse' ? styles.guestRatingBadgeReverse : ''}`}>
            <div className={`${layout === 'inline' ? styles.reviewsInline : ''}`}>
                <p className={`${styles.ratingLabel} ${classRating}`}>{label}</p>
                <p className={`${styles.reviewText}`}>{reviewsCount} reviews </p>
            </div>
            <div className={`${styles.rating} ${classRating} ${ratingSize === 'sm' ? styles.ratingSmall : ''} ${ratingClassName}`}>
                {Math.min(5, Math.max(0, Math.round(+score))).toFixed(1)}
            </div>
        </div>
    )
}