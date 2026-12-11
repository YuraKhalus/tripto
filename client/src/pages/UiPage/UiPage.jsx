import FavoriteButton from '../../components/ui//FavoriteButton/FavoriteButton'
import RatingScore from '../../components/ui/RatingScore/RatingScore'
import RatingStars from '../../components/ui/RatingStars/RatingStars'
import PropertyCard from '../../components/ui/PropertyCard/PropertyCard'
import SortDropdown from '../../components/ui/SortDropdown/SortDropdown'

const dataForSortDropdown = [
    {value: 'Recommended', label: 'Recommended'},
    {value: 'Distance (Near to Far)', label: 'Distance (Near to Far)'},
    {value: 'Top Reviewed', label: 'Top Reviewed'},
    {value: 'Highest Price', label: 'Highest Price'},
    {value: 'Lowest Price', label: 'Lowest Price'},
    {value: 'Star Rating (high to Low)', label: 'Star Rating (high to Low)'},
]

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
      "id": 3,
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
      "id": 4,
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
    }
]

export function UiPage() {
    return (<>
        <RatingStars value={0} starsFiling='full'/>
        <RatingStars value={1} starsFiling='full'/>
        <RatingStars value={2} starsFiling='full'/>
        <RatingStars value={3} starsFiling='full'/>
        <RatingStars value={4} starsFiling='full'/>
        <RatingStars value={5} starsFiling='full'/>

        <div style={{display: 'flex', gap: '25px', marginBlock: '20px'}}>
          <RatingScore score={1} reviewsCount={100}/>
          <RatingScore score={2} reviewsCount={100}/>
          <RatingScore score={3} reviewsCount={100}/>
          <RatingScore score={4} reviewsCount={100}/>
          <RatingScore score={5} reviewsCount={100}/>
        </div>

        <div style={{display: 'flex', gap: '25px', marginBlock: '20px'}}>
          <RatingScore score={1} reviewsCount={100} revert={'reverse'}/>
          <RatingScore score={2} reviewsCount={100} revert={'reverse'}/>
          <RatingScore score={3} reviewsCount={100} revert={'reverse'}/>
          <RatingScore score={4} reviewsCount={100} revert={'reverse'}/>
          <RatingScore score={5} reviewsCount={100} revert={'reverse'}/>
        </div>

        <div style={{display: 'flex', gap: '25px', marginBlock: '20px'}}>
          <RatingScore score={1} reviewsCount={100} layout={'inline'} revert={'reverse'}/>
          <RatingScore score={2} reviewsCount={100} layout={'inline'} revert={'reverse'}/>
          <RatingScore score={3} reviewsCount={100} layout={'inline'} revert={'reverse'}/>
          <RatingScore score={4} reviewsCount={100} layout={'inline'} revert={'reverse'}/>
          <RatingScore score={5} reviewsCount={100} layout={'inline'} revert={'reverse'}/>
        </div>

        <div style={{display: 'flex', gap: '25px', marginBlock: '20px'}}>
          <RatingScore score={1} reviewsCount={100} layout={'inline'} revert={'reverse'} ratingSize='sm'/>
          <RatingScore score={2} reviewsCount={100} layout={'inline'} revert={'reverse'} ratingSize='sm'/>
          <RatingScore score={3} reviewsCount={100} layout={'inline'} revert={'reverse'} ratingSize='sm'/>
          <RatingScore score={4} reviewsCount={100} layout={'inline'} revert={'reverse'} ratingSize='sm'/>
          <RatingScore score={5} reviewsCount={100} layout={'inline'} revert={'reverse'} ratingSize='sm'/>
        </div>

        <FavoriteButton active={false}/>
        <FavoriteButton active={true}/>

        <div style={{display: 'flex', flexDirection: 'column', gap: '15px', marginBlock: '20px'}}>
          <PropertyCard listing={dataForPropertyCard[0]} layout='horizontal' isFavorite={false} starType = 'full' imgType = 'default'/>
          <PropertyCard listing={dataForPropertyCard[1]} layout='vertical' isFavorite={true} starType = 'full' imgType = 'default'/>
          <PropertyCard listing={dataForPropertyCard[2]} layout='vertical' isFavorite={true} starType = 'abbreviated' imgType = 'default'/>
          <PropertyCard listing={dataForPropertyCard[3]} layout='vertical' isFavorite={false} starType = 'full' imgType = 'miniImg'/>
        </div>
        


        <SortDropdown options={dataForSortDropdown}/>
    </>)
    
}