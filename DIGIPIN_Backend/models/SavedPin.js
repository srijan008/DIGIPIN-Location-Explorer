const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const SavedPin = new Schema({
name: { type: String, required: false },
digipin: { type: String, required: true },
lat: { type: Number, required: true },
lon: { type: Number, required: true },
createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('SavedPin', SavedPin);