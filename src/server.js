'use strict';

require('dotenv').config();

const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');

const homeRoutes = require('./routes/home');
const depRoutes = require('./routes/dep');
const infoRoutes = require('./routes/info');
const healthRoutes = require('./routes/health');

const app = express();
const PORT = process.env.PORT || 8084;

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

// Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(compression());
app.use(morgan('combined'));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, '..', 'public')));

// Routes
app.use('/', homeRoutes);
app.use('/dep', depRoutes);
app.use('/info', infoRoutes);
app.use('/health', healthRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).render('error', {
    appName: 'cherry-js1',
    ecosystem: 'Node 22',
    framework: 'Express',
    pageTitle: 'Not Found',
    message: 'Page not found'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', {
    appName: 'cherry-js1',
    ecosystem: 'Node 22',
    framework: 'Express',
    pageTitle: 'Error',
    message: 'Internal server error'
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`cherry-js1 running at http://localhost:${PORT}`);
  });
}

module.exports = app;
