import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { ArrowLeft, Search, MapPin, Navigation } from 'lucide-react';
import L from 'leaflet';
import Navbar from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';
import { healthcareFacilities, mapCenter } from '../data/healthcareFacilities';
import 'leaflet/dist/leaflet.css';

export default function MapPage() {
  const navigate = useNavigate();

  useEffect(() => {
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });
  }, []);
  const { t } = useLanguage();
  const [search, setSearch] = useState('');

  const filtered = useMemo(
    () =>
      healthcareFacilities.filter(
        (l) =>
          l.name.toLowerCase().includes(search.toLowerCase()) ||
          l.type.toLowerCase().includes(search.toLowerCase()) ||
          (l.address && l.address.toLowerCase().includes(search.toLowerCase()))
      ),
    [search]
  );

  return (
    <div className="page-with-nav">
      <Navbar />
      <div className="page-content map-page-content">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={20} /> {t('back')}
        </button>

        <h1 className="page-title">{t('nearbyHospitals')}</h1>
        <p className="map-osm-credit">Powered by OpenStreetMap</p>

        <div className="map-search">
          <Search size={20} />
          <input
            type="text"
            placeholder={t('searchHospitals')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="map-container">
          <MapContainer center={mapCenter} zoom={14} scrollWheelZoom={true} className="leaflet-map">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filtered.map((loc) => (
              <Marker key={loc.id} position={[loc.lat, loc.lng]}>
                <Popup>
                  <strong>{loc.name}</strong>
                  <br />
                  {loc.type}
                  <br />
                  {loc.address}
                  <br />
                  <small>{loc.distance}</small>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <div className="location-cards">
          {filtered.map((loc) => (
            <div key={loc.id} className="location-card">
              <div className="location-icon">
                <MapPin size={24} />
              </div>
              <div className="location-info">
                <h4>{loc.name}</h4>
                <span className="location-type">{loc.type}</span>
                <p>{loc.address}</p>
                <div className="location-distance">
                  <Navigation size={14} />
                  {loc.distance}
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-navigate"
              >
                {t('getDirections')}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
