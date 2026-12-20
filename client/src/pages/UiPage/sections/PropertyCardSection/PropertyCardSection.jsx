import PropertyCard from "../../../../components/ui/PropertyCard/PropertyCard"
import { Frame } from "../../Frame/Frame"
import styles from './PropertyCardSection.module.css'

const dataForPropertyCard = [
    {
        "id": 1,
        "name": "Cozy apartaments Plaza España, 3 bedrooms",
        "pictureUrl": "https://a0.muscache.com/pictures/miso/Hosting-846093318788581404/original/d5cf8e54-a36d-4d1f-9240-d858df276b3c.jpeg",
        "neighbourhood": "la Nova Esquerra de l'Eixample",
        "roomType": "Entire home/apt",
        "accommodates": 5,
        "price": 335,
        "rating": 4.73,
        "reviewsCount": 3111,
        "location": {
            "lat": 41.37953,
            "lng": 2.1466
        }
    },
    {
      "id": 2,
      "name": "Studio for 3 people with a kitchen",
      "pictureUrl": null,
      "neighbourhood": null,
      "roomType": "Hotel room",
      "accommodates": 3,
      "price": null,
      "rating": 4.61,
      "reviewsCount": 1067,
      "location": {
        "lat": 41.37246,
        "lng": 2.16787
      }
    },
    {
      "id": 3,
      "name": "Bed in a shared mixed room for 8 pax. Unite Hostel",
      "pictureUrl": "https://a0.muscache.com/pictures/miso/Hosting-52981104/original/295fae11-18ea-4ab1-af39-aa3448fd6e87.jpeg",
      "neighbourhood": "la Vila Olímpica del Poblenou",
      "roomType": "Shared room",
      "accommodates": 1,
      "price": 45,
      "rating": 4.49,
      "reviewsCount": 2036,
      "location": {
        "lat": 41.3910693,
        "lng": 2.1964546
      }
    },
    {
      "id": 4,
      "name": "Bright, central & spacious studio, Rambla, AC",
      "pictureUrl": "https://a0.muscache.com/pictures/hosting/Hosting-18572961/original/5835b5ce-67b0-42ee-a57f-a1cb9d62f493.jpeg",
      "neighbourhood": "el Barri Gòtic",
      "roomType": "Entire home/apt",
      "accommodates": 4,
      "price": 272,
      "rating": 4.56,
      "reviewsCount": 1310,
      "location": {
        "lat": 41.3817,
        "lng": 2.17417
      },
    },
    {
      "id": 5,
      "name": "Studio for 3 people with a kitchen",
      "pictureUrl": "https://a0.muscache.com/pictures/cafaaeb7-06bc-4947-afdf-7a85ea5891ff.jpg",
      "neighbourhood": "el Poble Sec",
      "roomType": "Hotel room",
      "accommodates": 3,
      "price": 156,
      "rating": 4.61,
      "reviewsCount": 1067,
      "location": {
        "lat": 41.37246,
        "lng": 2.16787
      }
    },

]

export function PropertyCardSection() {
    return (
        <Frame title='Product Card'>
            <div className={styles.cardBox}>
                <PropertyCard listing={dataForPropertyCard[0]} layout='horizontal' isFavorite={false} starType = 'full' imgType = 'default'/>
                <PropertyCard listing={dataForPropertyCard[1]} layout='horizontal' isFavorite={false} starType = 'full' imgType = 'default'/>
                <div className={styles.cardBox2}>
                  <PropertyCard listing={dataForPropertyCard[2]} layout='vertical' isFavorite={true} starType = 'full' imgType = 'default'/>
                  <PropertyCard listing={dataForPropertyCard[3]} layout='vertical' isFavorite={true} starType = 'abbreviated' imgType = 'default'/>
                  <PropertyCard listing={dataForPropertyCard[4]} layout='vertical' isFavorite={false} starType = 'full' imgType = 'miniImg'/>
                </div>
                
                
            </div>
        </Frame>
    )
}