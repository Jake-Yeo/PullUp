import { expect } from 'chai';
import request from 'supertest';
import { setupIntegrationTests, getTestApp } from '../helpers/setup.js';
import { SEED_IDS } from '../helpers/seed.js';
import { TEST_AUTH, asUser } from '../helpers/auth.js';

setupIntegrationTests();

const validPullupBody = {
    title: 'Library Study Session',
    description: 'Quiet study at IKB',
    allowPlusOnes: false,
    location: { lat: 49.26, lng: -123.25 },
    creator: SEED_IDS.alice,
    invitees: [SEED_IDS.bob, SEED_IDS.charlie],
    pullupDate: '2026-12-01T18:00:00.000Z',
};

describe('Pullup Invitations API', () => {
    it('GET /pullups/:id/invitations lists Morning Run invitees', async () => {
        const res = await request(getTestApp())
            .get(`/pullups/${SEED_IDS.morningRun}/invitations`)
            .expect(200);

        expect(res.body.length).to.be.at.least(2);
        const ids = res.body.map((id) => String(id));
        expect(ids).to.include(SEED_IDS.bob);
        expect(ids).to.include(SEED_IDS.charlie);
    });

    it('POST /pullups/:id/invitations invites Joe', async () => {
        const createRes = await request(getTestApp())
            .post('/pullups')
            .send(validPullupBody)
            .expect(201);

        const pullupId = createRes.body.id;

        const res = await request(getTestApp())
            .post(`/pullups/${pullupId}/invitations`)
            .send({ invitee_ids: [SEED_IDS.joe] })
            .expect(201);

        expect(res.body.length).to.equal(1);
        expect(res.body[0].id).to.be.a('string');
    });

    it('PATCH invitation RSVP and GET rsvps includes invitee', async () => {
        const createRes = await request(getTestApp())
            .post('/pullups')
            .send(validPullupBody)
            .expect(201);

        const pullupId = createRes.body.id;

        const inviteRes = await request(getTestApp())
            .post(`/pullups/${pullupId}/invitations`)
            .send({ invitee_ids: [SEED_IDS.joe] })
            .expect(201);

        const invitationId = inviteRes.body[0].id;

        await request(getTestApp())
            .patch(`/pullups/${pullupId}/invitations/${invitationId}`)
            .send({ rsvp: true })
            .expect(200);

        const rsvps = await request(getTestApp())
            .get(`/pullups/${pullupId}/rsvps`)
            .expect(200);

        const ids = rsvps.body.map((id) => String(id));
        expect(ids).to.include(SEED_IDS.joe);
    });

    it('PATCH /invitations removes invitees by user_ids', async () => {
        const createRes = await request(getTestApp())
            .post('/pullups')
            .send(validPullupBody)
            .expect(201);

        const pullupId = createRes.body.id;

        await request(getTestApp())
            .post(`/pullups/${pullupId}/invitations`)
            .send({ invitee_ids: [SEED_IDS.joe] })
            .expect(201);

        await request(getTestApp())
            .patch(`/pullups/${pullupId}/invitations`)
            .send({ user_ids: [SEED_IDS.joe] })
            .expect(200);

        const invitees = await request(getTestApp())
            .get(`/pullups/${pullupId}/invitations`)
            .expect(200);

        const ids = invitees.body.map((id) => String(id));
        expect(ids).to.not.include(SEED_IDS.joe);
    });

    it('returns 403 when Bob deletes Alice pullup', async () => {
        await request(getTestApp())
            .delete(`/pullups/${SEED_IDS.morningRun}`)
            .set(asUser(TEST_AUTH.bob))
            .expect(403);
    });
});
