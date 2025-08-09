import request from 'supertest';
import app from '../app';

describe('Champions League API', () => {
  describe('Health Check', () => {
    it('should return API health status', async () => {
      const response = await request(app)
        .get('/api/v1/health')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('Champions League API');
    });
  });

  describe('API Info', () => {
    it('should return API information', async () => {
      const response = await request(app)
        .get('/api/v1/info')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe('Champions League API');
      expect(response.body.data.endpoints).toBeDefined();
    });
  });

  describe('Teams Endpoint', () => {
    it('should return list of teams', async () => {
      const response = await request(app)
        .get('/api/v1/teams')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.pagination).toBeDefined();
    });

    it('should return a specific team by ID', async () => {
      const response = await request(app)
        .get('/api/v1/teams/1')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe('1');
      expect(response.body.data.name).toBeDefined();
    });

    it('should return 404 for non-existent team', async () => {
      const response = await request(app)
        .get('/api/v1/teams/999')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('não encontrado');
    });
  });

  describe('Players Endpoint', () => {
    it('should return list of players', async () => {
      const response = await request(app)
        .get('/api/v1/players')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should return top scorers', async () => {
      const response = await request(app)
        .get('/api/v1/players/top/scorers?limit=5')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBeLessThanOrEqual(5);
    });
  });

  describe('Matches Endpoint', () => {
    it('should return list of matches', async () => {
      const response = await request(app)
        .get('/api/v1/matches')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should return upcoming matches', async () => {
      const response = await request(app)
        .get('/api/v1/matches/upcoming')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('Standings Endpoint', () => {
    it('should return standings', async () => {
      const response = await request(app)
        .get('/api/v1/standings')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should return overall standings', async () => {
      const response = await request(app)
        .get('/api/v1/standings/overall')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('Error Handling', () => {
    it('should return 404 for non-existent routes', async () => {
      const response = await request(app)
        .get('/api/v1/non-existent')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('não encontrada');
    });

    it('should validate pagination parameters', async () => {
      const response = await request(app)
        .get('/api/v1/teams?page=-1')
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('positivo');
    });
  });
});