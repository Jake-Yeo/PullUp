import { expect } from 'chai';
import request from 'supertest';
import { setupIntegrationTests, getTestApp } from '../helpers/setup.js';
import { SEED_IDS } from '../helpers/seed.js';
import { TEST_AUTH, asUser } from '../helpers/auth.js';

setupIntegrationTests();

describe('Social Circles API', () => {
    it('GET /users/:id/social_circles lists Alice circles', async () => {
        const res = await request(getTestApp())
            .get(`/users/${SEED_IDS.alice}/social_circles`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        const names = res.body.map((c) => c.name);
        expect(names.some((n) => n.includes('Run Club'))).to.be.true;
        expect(res.body.length).to.equal(3);
    });

    it('POST /users/:id/social_circles creates a circle', async () => {
        const res = await request(getTestApp())
            .post(`/users/${SEED_IDS.alice}/social_circles`)
            .set(asUser(TEST_AUTH.alice))
            .send({
                name: 'New Gaming Group',
                circleMembers: [SEED_IDS.charlie, SEED_IDS.diana],
            })
            .expect(201);

        const created = res.body.find((c) => c.name === 'New Gaming Group');
        expect(created).to.exist;
        expect(created.members.length).to.equal(2);
    });

    it('GET /users/:id/social_circles/:circle_id returns members', async () => {
        const res = await request(getTestApp())
            .get(`/users/${SEED_IDS.alice}/social_circles/${SEED_IDS.circle1}`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        expect(res.body.length).to.be.at.least(1);
        const names = res.body.map((m) => m.name);
        expect(names).to.include('Charlie');
    });

    it('PATCH /users/:id/social_circles/:circle_id replaces members', async () => {
        const res = await request(getTestApp())
            .patch(`/users/${SEED_IDS.alice}/social_circles/${SEED_IDS.circle1}`)
            .set(asUser(TEST_AUTH.alice))
            .send({ members: [SEED_IDS.bob, SEED_IDS.diana] })
            .expect(200);

        const memberIds = res.body.members.map((m) => String(m._id ?? m));
        expect(memberIds).to.include(SEED_IDS.bob);
        expect(memberIds).to.include(SEED_IDS.diana);
        expect(memberIds).to.not.include(SEED_IDS.charlie);
    });

    it('DELETE /users/:id/social_circles/:circle_id deletes a circle', async () => {
        const res = await request(getTestApp())
            .delete(`/users/${SEED_IDS.alice}/social_circles/${SEED_IDS.circle1}`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        const ids = res.body.map((c) => String(c._id));
        expect(ids).to.not.include(SEED_IDS.circle1);
        expect(res.body.length).to.equal(2);
    });

    it('returns 403 when Bob mutates Alice circles', async () => {
        await request(getTestApp())
            .delete(`/users/${SEED_IDS.alice}/social_circles/${SEED_IDS.circle1}`)
            .set(asUser(TEST_AUTH.bob))
            .expect(403);
    });
});
