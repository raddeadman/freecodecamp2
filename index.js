// index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors({ optionsSuccessStatus: 200 }));
app.use(express.static('public'));

// Trust reverse proxies (needed on FCC / Replit to get real client IP)
app.set('trust proxy', true);

// Home
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Hello (starter)
app.get('/api/hello', (req, res) => {
  res.json({ greeting: 'hello API' });
});

// ✅ Header Parser endpoint
app.get('/api/whoami', (req, res) => {
  const ipaddress =
    (req.headers['x-forwarded-for'] && req.headers['x-forwarded-for'].split(',')[0].trim()) ||
    req.ip ||
    req.socket?.remoteAddress ||
    '';

  const language = req.headers['accept-language'] || '';
  const software = req.headers['user-agent'] || '';

  res.json({ ipaddress, language, software });
});

// Listen
const PORT = process.env.PORT || 3000;
const listener = app.listen(PORT, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
