const express = require('express');
const router = express.Router();
const { getDigipin, getLatLngFromDigipin } = require('../digipin');
const SavedPin = require('../models/SavedPin');


router.post('/from-coords', (req, res) => {
try {
const { lat, lon, formatted } = req.body;
const code = getDigipin(Number(lat), Number(lon), { formatted: !!formatted });
res.json({ digipin: code });
} catch (err) {
res.status(400).json({ error: err.message });
}
});


router.post('/from-code', (req, res) => {
  const { digipin } = req.body;
  try {
    // console.log('Decoded coords:', coords);

    const { lat, lon } = getLatLngFromDigipin(digipin);
    // console.log('Decoded coords:', { lat, lon });

    res.json({ lat, lon });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});



// save a digipin to DB
// router.post('/save', async (req, res) => {
// try {
// const { name, digipin } = req.body;
// const { lat, lon } = getLatLngFromDigipin(digipin);
// const doc = new SavedPin({ name, digipin, lat, lon });
// await doc.save();
// res.json({ ok: true, id: doc._id });
// } catch (err) {
// res.status(400).json({ error: err.message });
// }
// });


// router.get('/saved', async (req, res) => {
// const docs = await SavedPin.find().sort({ createdAt: -1 }).limit(200);
// res.json(docs);
// });


module.exports = router;