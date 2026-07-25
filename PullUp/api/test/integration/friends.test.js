import { expect } from 'chai';
import request from 'supertest';
import { setupIntegrationTests, getTestApp } from '../helpers/setup.js';
import { SEED_IDS } from '../helpers/seed.js';
import { TEST_AUTH, asUser } from '../helpers/auth.js';

setupIntegrationTests();

describe('Friends API', () => {
    it('GET /users/:id/friends returns Alice friends including Charlie', async () => {
        const res = await request(getTestApp())
            .get(`/users/${SEED_IDS.alice}/friends`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        const names = res.body.map((f) => f.name);
        expect(names).to.include('Charlie');
    });

    it('POST /users/:id/friends/:username sends a friend request', async () => {
        const res = await request(getTestApp())
            .post(`/users/${SEED_IDS.charlie}/friends/PainterBob`)
            .set(asUser(TEST_AUTH.charlie))
            .expect(201);

        expect(res.body.requesterId).to.exist;
        expect(res.body.requesteeId).to.exist;
    });

    it('GET /users/:id/friend_requests?type=incoming returns requests', async () => {
        const res = await request(getTestApp())
            .get(`/users/${SEED_IDS.alice}/friend_requests?type=incoming`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        expect(res.body.length).to.be.at.least(1);
        const ids = res.body.map((r) => String(r._id));
        expect(ids).to.include(SEED_IDS.request2);
    });

    it('GET /users/:id/friend_requests?type=outgoing returns requests', async () => {
        const res = await request(getTestApp())
            .get(`/users/${SEED_IDS.alice}/friend_requests?type=outgoing`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        expect(res.body.length).to.be.at.least(1);
        const ids = res.body.map((r) => String(r._id));
        expect(ids).to.include(SEED_IDS.request1);
    });

    it('DELETE friend_requests?action=accept accepts Joe request', async () => {
        await request(getTestApp())
            .delete(`/users/${SEED_IDS.alice}/friend_requests/${SEED_IDS.request2}?action=accept`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        const friends = await request(getTestApp())
            .get(`/users/${SEED_IDS.alice}/friends`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        const ids = friends.body.map((f) => String(f._id));
        expect(ids).to.include(SEED_IDS.joe);
    });

    it('DELETE friend_requests?action=reject rejects an incoming request', async () => {
        await request(getTestApp())
            .delete(`/users/${SEED_IDS.alice}/friend_requests/${SEED_IDS.request2}?action=reject`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        const res = await request(getTestApp())
            .get(`/users/${SEED_IDS.alice}/friend_requests?type=incoming`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        const ids = res.body.map((r) => String(r._id));
        expect(ids).to.not.include(SEED_IDS.request2);
    });

    it('DELETE friend_requests?action=rescind cancels Alice request to Bob', async () => {
        await request(getTestApp())
            .delete(`/users/${SEED_IDS.alice}/friend_requests/${SEED_IDS.request1}?action=rescind`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        const res = await request(getTestApp())
            .get(`/users/${SEED_IDS.alice}/friend_requests?type=outgoing`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        const ids = res.body.map((r) => String(r._id));
        expect(ids).to.not.include(SEED_IDS.request1);
    });

    it('DELETE /users/:id/friends/:friend_id removes Charlie', async () => {
        await request(getTestApp())
            .delete(`/users/${SEED_IDS.alice}/friends/${SEED_IDS.charlie}`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        const friends = await request(getTestApp())
            .get(`/users/${SEED_IDS.alice}/friends`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        const ids = friends.body.map((f) => String(f._id));
        expect(ids).to.not.include(SEED_IDS.charlie);
    });

    it('returns 403 when Bob mutates Alice friends', async () => {
        await request(getTestApp())
            .delete(`/users/${SEED_IDS.alice}/friends/${SEED_IDS.charlie}`)
            .set(asUser(TEST_AUTH.bob))
            .expect(403);
    });
});
