import { useState } from 'react'
import FavoriteButton from '../FavoriteButton/FavoriteButton'
import RatingScore from '../RatingScore/RatingScore'
import RatingStars from '../RatingStars/RatingStars'

import styles from './PropertyCard.module.css'
import {Link} from 'react-router-dom'

import ImageNotFaund from '../../../assets/image-not-found.png'

export default function PropertyCard({listing, layout = 'horizontal', badge, isFavorite = false, starType = 'full', imgType = 'default'}) {
    const [activeButton, setActiveButton] = useState(isFavorite)

    if (!listing) return null;

    const {id, name, pictureUrl, neighbourhood, roomType, accommodates, price, rating, reviewsCount} = listing

    if (layout === 'vertical') {
        return (
            <Link className={`${styles.card} ${styles.cardVertical}`} to={`/listing/${id}`}>
                <div className={`${styles.cardImg} ${styles.verticalImg} ${imgType === 'miniImg' ? styles.miniImg : ''}`}>
                    {pictureUrl ? <img src={pictureUrl} alt="Image rooms" /> : <img src={ImageNotFaund} alt='Image not faund'/>}
                    <FavoriteButton 
                        active={activeButton}
                        onToggle={() => {
                            setActiveButton(activeButton => !activeButton)
                        }}
                    />
                </div>
                <div className={styles.cardDetails}>
                    <div>
                        <div className={`${styles.title} ${styles.titleVertical} ${starType === 'full' ? styles.mdText : styles.smText}`}>
                            <h2>{name}</h2>
                            {starType === 'full' ? <RatingStars value={rating} size='md'/> : <div className={styles.rate}>{Math.round(+rating)}<RatingStars value={1}/></div>}
                        </div>

                        <RatingScore 
                            score={rating} 
                            reviewsCount={reviewsCount} 
                            layout='inline' 
                            revert='reverse' 
                            ratingSize='sm' 
                            ratingClassName={styles.ratingOnCardHover}
                        />
                        <div className={`${styles.propertyInfo}`}>
                            <span className={`${styles.property}`}>{neighbourhood ? neighbourhood : 'district not specified'}</span>
                            <span className={`${styles.property}`}>{roomType}</span>
                            <span className={`${styles.property}`}>accom: {accommodates}</span>
                        </div>

                        <div className="">
                            <p className={styles.price}>{price ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price) : 'price not specified'}</p>
                            {/* <p className={styles.lengthOfStayNumberOfGuests}>5 nights, 2 adults</p> */}
                        </div>

                    </div>
                </div>
            </Link>
        )
    }

    return (
        <Link className={styles.card} to={`/listing/${id}`}>
            <div className={`${styles.cardImg} ${styles.horizontalImg}`}>
                {pictureUrl ? <img src={pictureUrl} alt="Image rooms" /> : <img src={ImageNotFaund} alt='Image not faund' />}
                <FavoriteButton 
                    active={activeButton}
                    onToggle={() => {
                        setActiveButton(activeButton => !activeButton)
                    }}
                />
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

                    <RatingScore score={rating} reviewsCount={reviewsCount} ratingClassName={styles.ratingOnCardHover} />
                </div>

                <div className={styles.hotelDetails}>

                    <div className={styles.hotelDescription}>
                        <div className={`${styles.propertyInfo}`}>
                            <span className={`${styles.property}`}>{neighbourhood ? neighbourhood : 'district not specified'}</span>
                            <span className={`${styles.property}`}>{roomType}</span>
                            <span className={`${styles.property}`}>accom: {accommodates}</span>
                        </div>
                        <div className={`${styles.chips}`}>
                            <span className={`${styles.chip} ${styles.iconBread}`}>Breakfast included</span>
                            <span className={`${styles.chip} ${styles.iconCard}`}>No prepayment needed</span>
                        </div>

                    </div>

                    <div>
                        <p className={styles.price}>{price ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price) : 'price not specified'}</p>
                        {/* <p className={styles.lengthOfStayNumberOfGuests}>5 nights, 2 adults</p> */}
                    </div>

                </div>

                   
            </div>
        </Link>
    )
}

function NotFoundImage() {
    return (
        <div className={styles.notFoundImage}>
            <p>Not Found Image</p>
        </div>
    )
}