import request from 'supertest';
import app from '../app.js';

describe('App Routes', () => {
    describe('GET /', () => {
        it('should return API documentation message', async () => {
            const response = await request(app)
                .get('/')
                .expect(200);

            expect(response.body).toHaveProperty('message');
        });
    });

    describe('GET /health', () => {
        it('should return health check status', async () => {
            const response = await request(app)
                .get('/health')
                .expect(200);

            expect(response.body).toHaveProperty('message', 'API is running');
        });
    });

    describe('404 Handler', () => {
        it('should return 404 for non-existent routes', async () => {
            const response = await request(app)
                .get('/nonexistent')
                .expect(404);

            expect(response.body).toHaveProperty('error');
        });
    });
});

