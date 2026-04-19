'use strict';

const express = require('express');
const router = express.Router();
const { getAllDeps } = require('../services/depRegistry');

router.get('/', (req, res) => {
  const deps = getAllDeps();
  res.render('home', {
    appName: 'cherry-js1',
    ecosystem: 'Node 22',
    framework: 'Express',
    pageTitle: null,
    deps,
    depsJson: JSON.stringify(deps)
  });
});

module.exports = router;
