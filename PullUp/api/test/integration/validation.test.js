import { expect } from 'chai';
import request from 'supertest';
import { setupIntegrationTests, getTestApp } from '../helpers/setup.js';

setupIntegrationTests();

describe('Validation and error handling', () => {
    it('GET /users/invalid-id returns 400', async () => {
        const res = await request(getTestApp())
            .get('/users/invalid-id')
            .expect(400);

        expect(res.body.error).to.equal('Invalid user_id format');
    });

    it('GET /pullups/:id returns 404 for missing pullup', async () => {
        const res = await request(getTestApp())
            .get('/pullups/000000000000000000000099')
            .expect(404);

        expect(res.body.error).to.equal('Pullup not found');
    });
});
