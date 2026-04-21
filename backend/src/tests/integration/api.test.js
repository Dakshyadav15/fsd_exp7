import request from 'supertest';
import app from '../../server.js';
import db from '../../db.js';

describe('API Integration Tests', () => {
  beforeEach(() => {
    // Reset NODE_ENV if needed
    process.env.NODE_ENV = 'test';
  });

  describe('GET /api/health', () => {
    it('should return a 200 OK status and health check message', async () => {
      const response = await request(app).get('/api/health');
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status', 'OK');
      expect(response.body).toHaveProperty('message', 'Server is running');
    });
  });

  describe('Authentication & Users', () => {
    let token = '';

    it('should login an existing user and return a token', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({ email: 'alice@example.com', password: 'password123' });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('token');
      expect(response.body).toHaveProperty('user');
      expect(response.body.user.email).toBe('alice@example.com');
      
      token = response.body.token; // Save token for next tests
    });

    it('should deny access to /api/users without token', async () => {
      const response = await request(app).get('/api/users');
      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('error', 'Access denied. No token provided.');
    });

    it('should allow access to /api/users with a valid token', async () => {
      const response = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${token}`);
      
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
      // Ensure password is not returned
      expect(response.body[0]).not.toHaveProperty('password');
    });

    describe('TDD Feature: Delete User by ID', () => {
      it('should return 401 if trying to delete without a token', async () => {
        const response = await request(app).delete('/api/users/some-id');
        expect(response.status).toBe(401);
      });

      it('should delete a user and return 204 when requested by admin', async () => {
        // First, get all users to find Bob (the non-admin)
        const usersResponse = await request(app)
          .get('/api/users')
          .set('Authorization', `Bearer ${token}`);
        
        const bob = usersResponse.body.find(u => u.name.includes('Bob'));
        expect(bob).toBeDefined();

        const deleteResponse = await request(app)
          .delete(`/api/users/${bob.id}`)
          .set('Authorization', `Bearer ${token}`);
        
        expect(deleteResponse.status).toBe(204);

        // Verify Bob is gone
        const checkResponse = await request(app)
          .get('/api/users')
          .set('Authorization', `Bearer ${token}`);
        const remainingBob = checkResponse.body.find(u => u.name.includes('Bob'));
        expect(remainingBob).toBeUndefined();
      });
    });
  });
});
