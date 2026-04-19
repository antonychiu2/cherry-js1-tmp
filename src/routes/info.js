'use strict';

const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

router.get('/', (req, res) => {
  const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'package.json'), 'utf-8'));
  const labConfig = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'lab-config.json'), 'utf-8'));
  res.json({
    app: pkg.name,
    version: pkg.version,
    description: pkg.description,
    ecosystem: labConfig.ecosystem,
    framework: labConfig.framework,
    frameworkVersion: labConfig.frameworkVersion,
    nodeVersion: process.version
  });
});

module.exports = router;
