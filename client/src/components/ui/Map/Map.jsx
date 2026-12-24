import { LeafletMap, TileLayer, Marker, Circle, Polygon, Popup } from 'leaflet';
import 'leaflet/styles.css';
import { useEffect, useRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Heart from '../../icons/Heart';
import styles from './Map.module.css';
import Dolar from '../../icons/Dolar';

export default function Map({ viewX = 41.3874, viewY = 2.168, hotelsList }) {
  const currnetMap = useRef(null);

  const popupContent = (hotel) =>
    renderToStaticMarkup(
      <div className={styles.popupContent}>
        <Dolar />
        <span>{hotel.price}</span>
        {hotel.rating >= 4 && <Heart color="white" />}
      </div>,
    );

  useEffect(() => {
    const map = new LeafletMap(currnetMap.current).setView([viewX, viewY], 13);

    new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    hotelsList.forEach((hotel) => {
      const popup = new Popup({
        className: `${styles.popupContentBlock} ${styles.popupContentBlockWrapper} ${styles.tip}`,
        closeButton: false,
        closeOnClick: false,
        closeOnEscapeKey: false,
        autoClose: false,
      })
        .setLatLng([hotel.location.lat, hotel.location.lng])
        .setContent(popupContent(hotel))
        .addTo(map);
    });

    return () => {
      map.remove();
    };
  }, []);

  return <div className="" ref={currnetMap} style={{ height: '400px' }} />;
}
