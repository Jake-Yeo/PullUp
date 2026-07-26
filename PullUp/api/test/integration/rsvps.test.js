import { expect } from 'chai';
import request from 'supertest';
import { setupIntegrationTests, getTestApp } from '../helpers/setup.js';
import { SEED_IDS } from '../helpers/seed.js';
import { TEST_AUTH, asUser } from '../helpers/auth.js';

setupIntegrationTests();

describe('User RSVPs API', () => {
    it('GET /users/:id/rsvps?type=invitation lists Bob invitations', async () => {
        const res = await request(getTestApp())
            .get(`/users/${SEED_IDS.bob}/rsvps?type=invitation`)
            .set(asUser(TEST_AUTH.bob))
            .expect(200);

        const ids = res.body.map((p) => String(p._id));
        expect(ids).to.include(SEED_IDS.morningRun);
    });

    it('PATCH accept adds Morning Run to Bob rsvp list', async () => {
        await request(getTestApp())
            .patch(`/users/${SEED_IDS.bob}/rsvps/${SEED_IDS.morningRun}`)
            .set(asUser(TEST_AUTH.bob))
            .send({ action: 'accept' })
            .expect(200);

        const res = await request(getTestApp())
            .get(`/users/${SEED_IDS.bob}/rsvps?type=rsvp`)
            .set(asUser(TEST_AUTH.bob))
            .expect(200);

        const ids = res.body.map((p) => String(p._id));
        expect(ids).to.include(SEED_IDS.morningRun);
    });

    it('PATCH reject sets RSVP false', async () => {
        await request(getTestApp())
            .patch(`/users/${SEED_IDS.bob}/rsvps/${SEED_IDS.morningRun}`)
            .set(asUser(TEST_AUTH.bob))
            .send({ action: 'reject' })
            .expect(200);

        const pullup = await request(getTestApp())
            .get(`/pullups/${SEED_IDS.morningRun}`)
            .expect(200);

        const bobInvite = pullup.body.invitees.find(
            (i) => String(i.inviteeId?._id ?? i.inviteeId) === SEED_IDS.bob,
        );
        expect(bobInvite.rsvp).to.equal(false);
    });

    it('GET type=upcoming returns Alice upcoming pullups', async () => {
        const res = await request(getTestApp())
            .get(`/users/${SEED_IDS.alice}/rsvps?type=upcoming`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        // Morning Run is in the past (2026-06-25); Movie Night + Study Session are future relative to "today" Jul 2026
        expect(res.body.length).to.be.at.least(2);
    });

    it('GET type=hosted returns Alice hosted pullups', async () => {
        const res = await request(getTestApp())
            .get(`/users/${SEED_IDS.alice}/rsvps?type=hosted`)
            .set(asUser(TEST_AUTH.alice))
            .expect(200);

        const ids = res.body.map((p) => String(p._id));
        expect(ids).to.include(SEED_IDS.morningRun);
    });

    it('returns 403 when Alice accepts Bob RSVP', async () => {
        await request(getTestApp())
            .patch(`/users/${SEED_IDS.bob}/rsvps/${SEED_IDS.morningRun}`)
            .set(asUser(TEST_AUTH.alice))
            .send({ action: 'accept' })
            .expect(403);
    });
});
