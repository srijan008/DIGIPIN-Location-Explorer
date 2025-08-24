import React, { useState, useEffect } from 'react';
import MapView from './components/MapView';
import { fromCoords, fromCode } from './api';
import Footer from './Footer';

export default function App(){
  const [lat, setLat] = useState('');
  const [lon, setLon] = useState('');
  const [digipin, setDigipin] = useState('');
  const [saved, setSaved] = useState([]);

  // Load saved pins from localStorage
  useEffect(()=> {
    const stored = localStorage.getItem('savedPins');
    if(stored) setSaved(JSON.parse(stored));
  }, []);

  function saveToStorage(pins) {
    setSaved(pins);
    localStorage.setItem('savedPins', JSON.stringify(pins));
  }

  async function handleCoords(){
    try{
      const r = await fromCoords(Number(lat), Number(lon));
      if(r.digipin) setDigipin(r.digipin);
      else alert(r.error || 'No digipin returned');
    }catch(e){ alert(e.message || e); }
  }

  async function handleCode(){
    try{
      const r = await fromCode(digipin);
      if(r.lat !== undefined) { setLat(r.lat); setLon(r.lon); }
      else alert(r.error || 'No coords returned');
    }catch(e){ alert(e.message || e); }
  }

  function handleSave(){
    if(!digipin) return alert("No DIGIPIN to save");
    const newPin = { id: Date.now(), digipin, lat, lon };
    const pins = [...saved, newPin];
    saveToStorage(pins);
  }

  function handleDelete(id){
    const pins = saved.filter(p => p.id !== id);
    saveToStorage(pins);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">
      <h1 className="text-4xl font-extrabold mb-8 text-center tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
        DIGIPIN Location Explorer
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
        
        {/* Left Panel */}
        <div className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-gray-700">
          <h2 className="text-xl font-semibold mb-4">Generate or Locate DIGIPIN</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Latitude</label>
              <input value={lat} onChange={e=>setLat(e.target.value)}
                className="w-full p-2 rounded-lg bg-gray-900 border border-gray-600 focus:ring-2 focus:ring-cyan-500 outline-none" />
            </div>

            <div>
              <label className="block text-sm mb-1">Longitude</label>
              <input value={lon} onChange={e=>setLon(e.target.value)}
                className="w-full p-2 rounded-lg bg-gray-900 border border-gray-600 focus:ring-2 focus:ring-cyan-500 outline-none" />
            </div>

            <div className="flex gap-3">
              <button onClick={handleCoords}
                className="flex-1 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 font-medium">Get DIGIPIN</button>
              <button onClick={()=>{setLat('');setLon('');setDigipin('');}}
                className="flex-1 py-2 rounded-lg bg-gray-600 hover:bg-gray-700">Clear</button>
            </div>

            <div>
              <label className="block text-sm mb-1">DIGIPIN</label>
              <input value={digipin} onChange={e=>setDigipin(e.target.value)}
                className="w-full p-2 rounded-lg bg-gray-900 border border-gray-600 focus:ring-2 focus:ring-cyan-500 outline-none" />
            </div>

            <div className="flex gap-3">
              <button onClick={handleCode}
                className="flex-1 py-2 rounded-lg bg-green-600 hover:bg-green-700 font-medium">Locate</button>
              <button onClick={handleSave}
                className="flex-1 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 font-medium">Save</button>
            </div>
          </div>

          {/* Saved Pins */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Saved Pins</h3>
            {saved.length === 0 && <p className="text-gray-400 text-sm">No pins saved yet.</p>}
            <ul className="space-y-2">
              {saved.map(p => (
                <li key={p.id} className="flex justify-between items-center bg-gray-900/60 px-3 py-2 rounded-lg border border-gray-700">
                  <span className="text-sm">{p.digipin} — {Number(p.lat).toFixed(4)}, {Number(p.lon).toFixed(4)}</span>
                  <button onClick={()=>handleDelete(p.id)} className="text-red-400 hover:text-red-500 text-xs">Delete</button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Panel - Map */}
        <div className="rounded-2xl relative top-20 overflow-hidden shadow-lg border border-gray-700 h-[400px]">
            <MapView
              initial={[20, 80]}
              center={lat && lon ? [parseFloat(lat), parseFloat(lon)] : null}
              onClick={async (latlng) => {
                const latStr = latlng.lat.toFixed(6);
                const lonStr = latlng.lng.toFixed(6);
                setLat(latStr);
                setLon(lonStr);
                try {
                  const r = await fromCoords(latlng.lat, latlng.lng);
                  if (r.digipin) setDigipin(r.digipin);
                } catch (e) {
                  console.error(e);
                }
              }}
            />
          </div>

      </div>
      <Footer />
    </div>
  );
}
