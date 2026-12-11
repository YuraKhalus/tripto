import FavoriteButton from '../FavoriteButton/FavoriteButton'
import RatingScore from '../RatingScore/RatingScore'
import RatingStars from '../RatingStars/RatingStars'

import styles from './PropertyCard.module.css'
import {Link} from 'react-router-dom'

export default function PropertyCard({listing, layout = 'horizontal', badge, isFavorite, starType = 'full', imgType = 'default'}) {

    const {id, name, pictureUrl, neighbourhood, roomType, accommodates, price, rating, reviewsCount} = listing

    if (layout === 'vertical') {
        return (
            <Link className={`${styles.card} ${styles.cardVertical}`} to={`/listings/${id}`}>
                <div className={`${styles.cardImg} ${styles.verticalImg} ${imgType === 'miniImg' ? styles.miniImg : ''}`}>
                    <img src={pictureUrl} alt="Image rooms" />
                    <FavoriteButton active={isFavorite}/>
                </div>
                <div className={styles.cardDetails}>
                    <div>
                        <div className={`${styles.title} ${styles.titleVertical} ${starType === 'full' ? styles.mdText : styles.smText}`}>
                            <h2>{name}</h2>
                            {starType === 'full' ? <RatingStars value={rating} size='md'/> : <div className='rate'>{Math.round(+rating)}<RatingStars value={1}/></div>}
                        </div>

                        <RatingScore score={rating} reviewsCount={reviewsCount} layout='inline' revert='reverse' ratingSize='sm'/>
                        <div className={`${styles.propertyInfo}`}>
                            <span className={`${styles.property}`}>{neighbourhood}</span>
                            <span className={`${styles.property}`}>{roomType}</span>
                            <span className={`${styles.property}`}>accom: {accommodates}</span>
                        </div>

                        <div className="">
                            <p className={styles.price}>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)}</p>
                            {/* <p className={styles.lengthOfStayNumberOfGuests}>5 nights, 2 adults</p> */}
                        </div>

                    </div>
                </div>
            </Link>
        )
    }

    return (
        <Link className={styles.card} to={`/listings/${id}`}>
            <div className={`${styles.cardImg} ${styles.horizontalImg}`}>
                <img src={pictureUrl} alt="Image rooms" />
                <FavoriteButton active={isFavorite}/>
            </div>
            <div className={styles.cardDetails}>
                <div className={styles.hotelTitleRating}>
                    <div className={styles.hotelInfo}>
                        <div className={styles.title}>
                            <h2>{name}</h2>
                            <RatingStars value={rating}/>
                        </div>
                        <p className={styles.privateHost}>Managed by a private host</p>
                        <div className={styles.locationInfo}>
                            <span className={`${styles.location} ${styles.place} ${styles.iconPlace}`}>Barcelona, Spain</span>
                            <span className={`${styles.location}`}>0.6 km from centre</span>
                            <span className={`${styles.location} ${styles.iconMetro}`}>Metro access </span>
                            <span className={`${styles.location} ${styles.iconBeach}`}>100 m from beach</span>
                        </div>
                    </div>

                    <RatingScore score={rating} reviewsCount={reviewsCount}/>
                </div>

                <div className={styles.hotelDetails}>

                    <div className={styles.hotelDescription}>
                            <div className={`${styles.propertyInfo}`}>
                            <span className={`${styles.property}`}>{neighbourhood}</span>
                            <span className={`${styles.property}`}>{roomType}</span>
                            <span className={`${styles.property}`}>accom: {accommodates}</span>
                        </div>
                        <div className={`${styles.chips}`}>
                            <span className={`${styles.chip} ${styles.iconBread}`}>Breakfast included</span>
                            <span className={`${styles.chip} ${styles.iconCard}`}>No prepayment needed</span>
                        </div>

                    </div>

                    <div>
                        <p className={styles.price}>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)}</p>
                        {/* <p className={styles.lengthOfStayNumberOfGuests}>5 nights, 2 adults</p> */}
                    </div>

                </div>

                   
            </div>
        </Link>
    )
}