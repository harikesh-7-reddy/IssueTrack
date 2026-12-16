const cors = require('cors');
const express = require('express');
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');
const healthRouter = require('./routes/health');

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());
app.use('/api/health', healthRouter);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
