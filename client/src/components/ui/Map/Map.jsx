import { LeafletMap, TileLayer, Marker, Circle, Polygon, Popup } from 'leaflet';
import 'leaflet/styles.css';
import { useEffect, useRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Heart from '../../icons/Heart';

export default function Map({ viewX = 41.3874, viewY = 2.168, hotelsList }) {
  const currnetMap = useRef(null);

  const popupContent = (hotel) =>
    renderToStaticMarkup(
      <span>
        ${hotel.price} {hotel.rating >= 4 && <Heart />}
      </span>,
    );

  useEffect(() => {
    const map = new LeafletMap(currnetMap.current).setView([viewX, viewY], 12);

    new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    hotelsList.forEach((hotel) => {
      const popup = new Popup({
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

  return <div ref={currnetMap} style={{ height: '400px' }} />;
}
