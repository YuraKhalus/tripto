import { useState } from 'react';
import Map from '../../../../components/ui/Map/Map';
import { Button } from '../../../../components/ui/Button/Button';
import styles from './MapSection.module.css';
import { Frame } from '../../Frame/Frame';

const SAMPLE_LISTINGS = [
  {
    id: '846093318788581404',
    name: 'Cozy apartaments Plaza España, 3 bedrooms',
    neighbourhood: "la Nova Esquerra de l'Eixample",
    price: 335,
    rating: 4.73,
    reviewsCount: 3111,
    location: { lat: 41.37953, lng: 2.1466 },
  },
  {
    id: '1395616579066520047',
    name: 'Bed in a shared mixed room for 8 pax. Unite Hostel',
    neighbourhood: 'la Vila Olímpica del Poblenou',
    price: 45,
    rating: 4.49,
    reviewsCount: 2036,
    location: { lat: 41.3910693, lng: 2.1964546 },
  },
  {
    id: '18572961',
    name: 'Bright, central & spacious studio, Rambla, AC',
    neighbourhood: 'el Barri Gòtic',
    price: 272,
    rating: 4.56,
    reviewsCount: 1310,
    location: { lat: 41.3817, lng: 2.17417 },
  },
  {
    id: '14006090',
    name: 'Studio for 3 people with a kitchen',
    neighbourhood: 'el Poble Sec',
    price: 156,
    rating: 4.61,
    reviewsCount: 1067,
    location: { lat: 41.37246, lng: 2.16787 },
  },
  {
    id: '30760852',
    name: 'Spacious & Trendy Apartment near Sagrada Familia',
    neighbourhood: "el Camp d'en Grassot i Gràcia Nova",
    price: 218.88,
    rating: 4.87,
    reviewsCount: 2105,
    location: { lat: 41.40256881713867, lng: 2.1689059734344482 },
  },
];

export default function MapSection() {
  const [isClosed, setIsClosed] = useState(true);
  return (
    <Frame title={'Map'}>
      <div className={styles.mapsBlock}>
        <div>
          <Button className={styles.openMapButton} size="sm" onClick={() => setIsClosed(!isClosed)}>
            Open a map
          </Button>
          <Map chosedHotel={SAMPLE_LISTINGS[0]} isClosed={isClosed} onClick={setIsClosed} />
        </div>

        <Map chosedHotel={SAMPLE_LISTINGS[0]} />
        <Map chosedHotel={SAMPLE_LISTINGS[0]} isSmall={true} />
        <Map hotelsList={SAMPLE_LISTINGS} isSmall={true} />
      </div>
    </Frame>
  );
}
