import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import Navbar from '../components/Navbar';
import { useHealthWorker } from '../context/HealthWorkerContext';
import { useLanguage } from '../context/LanguageContext';
import { Users, Syringe, MapPin, ArrowLeft, Search, Navigation } from 'lucide-react';
import { healthcareFacilities, mapCenter } from '../data/healthcareFacilities';
import 'leaflet/dist/leaflet.css';

export default function HealthWorkerDashboard() {
  const navigate = useNavigate();
  const { getAllPatients, getVaccinationNeeds, refreshPatients } = useHealthWorker();
  const { t: translate } = useLanguage();
  const [activeTab, setActiveTab] = useState('patients');

  useEffect(() => {
    refreshPatients?.();
  }, []);
  const [mapSearch, setMapSearch] = useState('');

  const patients = Object.entries(getAllPatients());
  const vaccinationNeeds = getVaccinationNeeds();

  const filteredFacilities = healthcareFacilities.filter(
    (l) =>
      !mapSearch.trim() ||
      l.name.toLowerCase().includes(mapSearch.toLowerCase()) ||
      l.type.toLowerCase().includes(mapSearch.toLowerCase())
  );

  useEffect(() => {
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });
  }, []);

  return (
    <div className="page-with-nav hw-dashboard">
      <Navbar variant="healthworker" />
      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/hw-welcome')}>
          <ArrowLeft size={20} /> {translate('back')}
        </button>

        <h1 className="page-title">{translate('hwDashboard')}</h1>

        <div className="hw-tabs">
          <button
            className={`hw-tab ${activeTab === 'patients' ? 'active' : ''}`}
            onClick={() => setActiveTab('patients')}
          >
            <Users size={22} />
            {translate('hwViewPatients')} ({patients.length})
          </button>
          <button
            className={`hw-tab ${activeTab === 'vaccination' ? 'active' : ''}`}
            onClick={() => setActiveTab('vaccination')}
          >
            <Syringe size={22} />
            {translate('hwVaccinationNeeds')} ({vaccinationNeeds.length})
          </button>
          <button
            className={`hw-tab ${activeTab === 'map' ? 'active' : ''}`}
            onClick={() => setActiveTab('map')}
          >
            <MapPin size={22} />
            {translate('hwNearbyHospitals')}
          </button>
        </div>

        {activeTab === 'patients' && (
          <div className="patient-list">
            {patients.length === 0 ? (
              <p className="empty-state">{translate('hwNoPatients')}</p>
            ) : (
              patients.map(([mobile, p]) => (
                <div key={mobile} className="patient-card">
                  <div className="patient-card-header">
                    <h4>{p.name}</h4>
                    <span className="patient-mobile">{mobile}</span>
                  </div>
                  <div className="patient-card-details">
                    <span>{p.age} yrs</span>
                    <span>{p.gender}</span>
                    <span className="patient-village">📍 {p.village}</span>
                    {p.childrenUnder5 > 0 && (
                      <span className="vaccination-badge">👶 {p.childrenUnder5} child(ren) under 5</span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'vaccination' && (
          <div className="vaccination-needs">
            {vaccinationNeeds.length === 0 ? (
              <p className="empty-state">{translate('hwNoVaccinationNeeds')}</p>
            ) : (
              <>
                <p className="vaccination-intro">{translate('hwVaccinationIntro')}</p>
                {vaccinationNeeds.map((p) => (
                  <div key={p.mobile} className="vaccination-card">
                    <div className="vaccination-card-icon">💉</div>
                    <div className="vaccination-card-content">
                      <h4>{p.name}</h4>
                      <p className="vaccination-reason">{p.reason}</p>
                      <div className="vaccination-meta">
                        <span>📍 {p.village}</span>
                        <span>📞 {p.mobile}</span>
                        <span>{p.age} yrs</span>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}

        {activeTab === 'map' && (
          <div className="hw-map-section">
            <p className="hw-map-desc">{translate('hwMapDesc')}</p>
            <div className="map-search">
              <Search size={20} />
              <input
                type="text"
                placeholder={translate('searchHospitals')}
                value={mapSearch}
                onChange={(e) => setMapSearch(e.target.value)}
              />
            </div>
            <div className="map-container hw-map-container">
              <MapContainer center={mapCenter} zoom={14} scrollWheelZoom={true} className="leaflet-map">
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {filteredFacilities.map((loc) => (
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
            <div className="hw-location-cards">
              {filteredFacilities.map((loc) => (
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
                    {translate('getDirections')}
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
