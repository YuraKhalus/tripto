import { LeafletMap, TileLayer, Marker, Popup, DivIcon } from 'leaflet';
import 'leaflet/styles.css';
import { useEffect, useRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Heart from '../../icons/Heart';
import styles from './Map.module.css';
import Dolar from '../../icons/Dolar';
import MapPin from '../../icons/MapPin';
import Cross from '../../icons/Cross';

export default function Map({
  viewX = 41.3874,
  viewY = 2.168,
  hotelsList = null,
  chosedHotel = null,
  isSmall = false,
  isClosed,
  onClick,
}) {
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

    if (chosedHotel) {
      const height = isSmall ? 28 : 54;
      const width = isSmall ? 24 : 45;

      const customIcon = new DivIcon({
        html: renderToStaticMarkup(<MapPin width={width} height={height} />),
        className: styles.customMarker,
        iconSize: [width, height],
        iconAnchor: [width / 2, height],
      });

      const marker = new Marker([chosedHotel.location.lat, chosedHotel.location.lng], { icon: customIcon }).addTo(map);
    }

    if (hotelsList) {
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
    }

    return () => {
      map.remove();
    };
  }, []);

  return (
    <div className={`${styles.mapBlock} ${isClosed ? styles.closed : null}`}>
      <div
        className={`${styles.map} ${styles.control} ${styles.controlZoomButtons} ${styles.controlZoomInButton} ${styles.controlZoomButtonsOut} ${styles.controlZoomButtonsIn}`}
        ref={currnetMap}
        style={{ height: '400px' }}
      ></div>
      <div onClick={onClick} className={styles.cross}>
        <Cross size={25} color="black" />
      </div>
    </div>
  );
}
