'use strict';

const express = require('express');
const router = express.Router();
const { findDep } = require('../services/depRegistry');

router.get('/:name/:version', (req, res) => {
  const dep = findDep(req.params.name, req.params.version);
  if (!dep) {
    return res.status(404).render('error', {
      appName: 'cherry-js1',
      ecosystem: 'Node 22',
      framework: 'Express',
      pageTitle: 'Not Found',
      message: `Dependency ${req.params.name}@${req.params.version} not found`
    });
  }
  const sonatypeUrl = `https://ossindex.sonatype.org/component/${dep.purl}`;
  res.render('dep-detail', {
    appName: 'cherry-js1',
    ecosystem: 'Node 22',
    framework: 'Express',
    pageTitle: dep.name,
    dep,
    sonatypeUrl
  });
});

module.exports = router;
