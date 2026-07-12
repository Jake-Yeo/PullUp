import { expect } from 'chai';
import request from 'supertest';
import { setupIntegrationTests, getTestApp } from '../helpers/setup.js';
import { SEED_IDS } from '../helpers/seed.js';

setupIntegrationTests();

describe('Users API', () => {
    it('GET /users/:id returns Alice profile', async () => {
        const res = await request(getTestApp())
            .get(`/users/${SEED_IDS.alice}`)
            .expect(200);

        expect(res.body.name).to.equal('Alice');
        expect(res.body.email).to.equal('alice@example.com');
    });

    it('PATCH /users/:id updates profile and GET reflects change', async () => {
        await request(getTestApp())
            .patch(`/users/${SEED_IDS.alice}`)
            .send({ name: 'Alice Updated', age: 26 })
            .expect(200);

        const res = await request(getTestApp())
            .get(`/users/${SEED_IDS.alice}`)
            .expect(200);

        expect(res.body.name).to.equal('Alice Updated');
        expect(res.body.age).to.equal(26);
    });
});
