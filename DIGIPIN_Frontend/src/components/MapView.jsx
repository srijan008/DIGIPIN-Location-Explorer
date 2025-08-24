import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// fix default icon path for leaflet in Vite environments
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

function ClickHandler({ setPos, onClick }) {
  useMapEvents({
    click(e) {
      const coords = [e.latlng.lat, e.latlng.lng];
      setPos(coords);
      onClick && onClick(e.latlng);
    }
  });
  return null;
}

function Recenter({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, 13);
    }
  }, [center, map]);
  return null;
}

export default function MapView({ initial = [20,80], center = null, onClick }) {
  const [pos, setPos] = useState(null);

  // update marker when center changes
  useEffect(() => {
    if (center) {
      setPos(center);
    }
  }, [center]);

  return (
    <MapContainer center={initial} zoom={5} style={{ height: '60vh', width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <ClickHandler setPos={setPos} onClick={onClick} />
      {pos && (
        <Marker position={pos}>
          <Popup>
            {pos[0].toFixed(6)}, {pos[1].toFixed(6)}
          </Popup>
        </Marker>
      )}
      {center && <Recenter center={center} />}
    </MapContainer>
  );
}
