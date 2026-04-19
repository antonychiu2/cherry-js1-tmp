'use strict';

const { getAllDeps, findDep, searchDeps } = require('../src/services/depRegistry');

describe('depRegistry', () => {
  describe('getAllDeps', () => {
    it('should return all dependencies', () => {
      const deps = getAllDeps();
      expect(Array.isArray(deps)).toBe(true);
      expect(deps.length).toBe(23);
    });

    it('should return deps with required fields', () => {
      const deps = getAllDeps();
      deps.forEach(dep => {
        expect(dep).toHaveProperty('name');
        expect(dep).toHaveProperty('version');
        expect(dep).toHaveProperty('purl');
        expect(dep).toHaveProperty('description');
      });
    });
  });

  describe('findDep', () => {
    it('should find a dependency by name and version', () => {
      const dep = findDep('express', '5.1.0');
      expect(dep).not.toBeNull();
      expect(dep.name).toBe('express');
      expect(dep.version).toBe('5.1.0');
    });

    it('should return null for unknown dependency', () => {
      const dep = findDep('nonexistent', '0.0.0');
      expect(dep).toBeNull();
    });
  });

  describe('searchDeps', () => {
    it('should find dependencies matching query', () => {
      const results = searchDeps('express');
      expect(results.length).toBeGreaterThanOrEqual(1);
      expect(results.some(d => d.name === 'express')).toBe(true);
    });

    it('should return empty array for no matches', () => {
      const results = searchDeps('zzzzzzz');
      expect(results.length).toBe(0);
    });
  });
});
