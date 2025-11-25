const express = require('express');
const path = require('path');

const app = express();
const PORT = 5000;

// Disable caching to ensure updates are visible
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  next();
});

// Serve static files from the landingpage directory
app.use(express.static(path.join(__dirname, 'landingpage')));

// Handle known routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'landingpage', 'index.html'));
});

// Handle 404 - Page Not Found for all other routes
app.get('*', (req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'landingpage', '404.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on http://0.0.0.0:${PORT}`);
});
