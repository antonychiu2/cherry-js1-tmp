'use strict';

const request = require('supertest');
const app = require('../src/server');

describe('cherry-js1', () => {
  describe('GET /', () => {
    it('should return 200 and render home page', async () => {
      const res = await request(app).get('/');
      expect(res.status).toBe(200);
      expect(res.text).toContain('cherry-js1');
      expect(res.text).toContain('Dependency Explorer');
    });

    it('should display all dependencies', async () => {
      const res = await request(app).get('/');
      expect(res.text).toContain('express');
      expect(res.text).toContain('axios');
      expect(res.text).toContain('lodash');
    });
  });

  describe('GET /dep/:name/:version', () => {
    it('should return 200 for a valid dependency', async () => {
      const res = await request(app).get('/dep/express/5.1.0');
      expect(res.status).toBe(200);
      expect(res.text).toContain('express');
      expect(res.text).toContain('5.1.0');
      expect(res.text).toContain('Sonatype');
    });

    it('should return 404 for an unknown dependency', async () => {
      const res = await request(app).get('/dep/nonexistent/0.0.0');
      expect(res.status).toBe(404);
    });
  });

  describe('GET /health', () => {
    it('should return UP status', async () => {
      const res = await request(app).get('/health');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('UP');
    });
  });

  describe('GET /info', () => {
    it('should return app info', async () => {
      const res = await request(app).get('/info');
      expect(res.status).toBe(200);
      expect(res.body.app).toBe('cherry-js1');
      expect(res.body.ecosystem).toBe('node');
      expect(res.body.framework).toBe('express');
    });
  });
});
