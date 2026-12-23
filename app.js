const express = require('express');
const logger = require('./middleware/logger');
const profileRoutes = require('./routes/profileRoutes');
const skillRoutes = require('./routes/skillRoutes');

const app = express();
const PORT = 3000;

app.use(logger);
app.use(express.json());

app.use('/api/profiles', profileRoutes);
app.use('/api/skills', skillRoutes);

// only for checking the 500 response in Postman
app.get('/api/error-test', () => {
  throw new Error('Test error');
});

// no route matched
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// all errors end up here (4 arguments = error handler)
app.use((err, req, res, next) => {
  console.error(err.message);

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body' });
  }

  const status = err.status || 500;
  const message = status === 500 ? 'Internal server error' : err.message;
  res.status(status).json({ error: message });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
