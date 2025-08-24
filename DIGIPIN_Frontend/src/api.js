const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api/digipin';

export async function fromCoords(lat, lon) {
  const res = await fetch(BASE + '/from-coords', {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ lat, lon, formatted: true })
  });
  return res.json();
}

export async function fromCode(digipin) {
  const res = await fetch(BASE + '/from-code', {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ digipin })
  });
  return res.json();
}

export async function savePin(name, digipin) {
  const res = await fetch(BASE + '/save', {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ name, digipin })
  });
  return res.json();
}

export async function getSaved() {
  const res = await fetch(BASE + '/saved');
  return res.json();
}
