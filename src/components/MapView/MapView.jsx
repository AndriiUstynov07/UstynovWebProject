import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import './MapView.css';

// Після збірки Vite стандартні шляхи до іконок Leaflet не працюють, тому задаємо їх явно.
const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

/**
 * Карта OpenStreetMap з маркерами.
 * @param {{lat: number, lng: number, title: string, text?: string}[]} markers
 */
export default function MapView({ markers, zoom = 15, className = '' }) {
  const valid = markers.filter((m) => Number.isFinite(m.lat) && Number.isFinite(m.lng));

  if (valid.length === 0) {
    return <p className="map-view__error">Не вдалося визначити місце на карті.</p>;
  }

  return (
    <div className={`map-view ${className}`}>
      <MapContainer
        center={[valid[0].lat, valid[0].lng]}
        zoom={zoom}
        scrollWheelZoom={false}
        className="map-view__map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {valid.map((marker) => (
          <Marker key={`${marker.lat}-${marker.lng}`} position={[marker.lat, marker.lng]} icon={defaultIcon}>
            <Popup>
              <strong>{marker.title}</strong>
              {marker.text && (
                <>
                  <br />
                  {marker.text}
                </>
              )}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
