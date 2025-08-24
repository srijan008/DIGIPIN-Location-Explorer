require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');


const digipinRoutes = require('./routes/digipin');


const app = express();
app.use(cors());
app.use(bodyParser.json());


const PORT = process.env.PORT || 5000;


mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(()=> console.log('Mongo connected'))
.catch(err => console.error('Mongo connection error', err));


app.use('/api/digipin', digipinRoutes);


app.get('/', (req, res) => res.send('DIGIPIN backend running'));


app.listen(PORT, () => console.log('Server listening on', PORT));