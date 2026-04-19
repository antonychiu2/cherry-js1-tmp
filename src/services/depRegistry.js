'use strict';

const fs = require('fs');
const path = require('path');

let registry = null;

function loadRegistry() {
  if (registry) return registry;
  const filePath = path.join(__dirname, '..', '..', 'dep-registry.json');
  const data = fs.readFileSync(filePath, 'utf-8');
  registry = JSON.parse(data);
  return registry;
}

function getAllDeps() {
  return loadRegistry();
}

function findDep(name, version) {
  const deps = loadRegistry();
  return deps.find(d => d.name === name && d.version === version) || null;
}

function searchDeps(query) {
  const deps = loadRegistry();
  const q = query.toLowerCase();
  return deps.filter(d =>
    d.name.toLowerCase().includes(q) || d.version.includes(q)
  );
}

module.exports = { getAllDeps, findDep, searchDeps };
