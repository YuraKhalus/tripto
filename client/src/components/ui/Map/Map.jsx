import { LeafletMap, TileLayer, Marker, Circle, Polygon } from 'leaflet';
import 'leaflet/styles.css';
import { useEffect, useRef } from 'react';

export default function Map() {
  const currnetMap = useRef(null);

  useEffect(() => {
    const map = new LeafletMap(currnetMap.current).setView([51.505, -0.09], 13);

    new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    return () => {
      map.remove();
    };
  }, []);

  return <div ref={currnetMap} style={{ height: '400px' }} />;
}
