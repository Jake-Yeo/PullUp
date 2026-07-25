import { expect } from 'chai';
import request from 'supertest';
import { setupIntegrationTests, getTestApp } from '../helpers/setup.js';
import { SEED_IDS } from '../helpers/seed.js';
import { TEST_AUTH, asUser } from '../helpers/auth.js';

setupIntegrationTests();

const validPullupBody = {
    title: 'Library Study Session',
    description: 'Quiet study at IKB',
    allowPlusOnes: true,
    location: { lat: 49.26, lng: -123.25 },
    creator: SEED_IDS.alice,
    invitees: [SEED_IDS.bob, SEED_IDS.charlie],
    pullupDate: '2026-12-01T18:00:00.000Z',
};

async function createPullup() {
    const res = await request(getTestApp())
        .post('/pullups')
        .send(validPullupBody)
        .expect(201);

    return res.body.id;
}

function inviteeIdsOf(body) {
    return body.map((invitee) => String(invitee.inviteeId));
}

/** Invitation ids are only exposed on the pullup document, not the invitations response. */
async function findInvitationId(pullupId, userId) {
    const res = await request(getTestApp())
        .get(`/pullups/${pullupId}`)
        .expect(200);

    const invitee = res.body.invitees.find(
        (entry) => String(entry.inviteeId?._id ?? entry.inviteeId) === userId,
    );

    return invitee?._id;
}

describe('Pullup Invitations API', () => {
    it('GET /pullups/:id/invitations lists Morning Run invitees', async () => {
        const res = await request(getTestApp())
            .get(`/pullups/${SEED_IDS.morningRun}/invitations`)
            .expect(200);

        expect(res.body.length).to.be.at.least(2);
        const ids = inviteeIdsOf(res.body);
        expect(ids).to.include(SEED_IDS.bob);
        expect(ids).to.include(SEED_IDS.charlie);
    });

    it('POST /pullups/:id/invitations invites Joe', async () => {
        const pullupId = await createPullup();

        const res = await request(getTestApp())
            .post(`/pullups/${pullupId}/invitations`)
            .send({ invitees: [{ inviteeId: SEED_IDS.joe }] })
            .expect(201);

        expect(inviteeIdsOf(res.body)).to.include(SEED_IDS.joe);
    });

    it('POST /pullups/:id/invitations records plus-one extendedBy', async () => {
        const pullupId = await createPullup();

        const res = await request(getTestApp())
            .post(`/pullups/${pullupId}/invitations`)
            .send({
                invitees: [{ inviteeId: SEED_IDS.joe, extendedBy: SEED_IDS.charlie }],
            })
            .expect(201);

        const plusOne = res.body.find((invitee) => String(invitee.inviteeId) === SEED_IDS.joe);
        expect(String(plusOne.extendedBy)).to.equal(SEED_IDS.charlie);
    });

    it('POST /pullups/:id/invitations rejects invalid invitees payload', async () => {
        const pullupId = await createPullup();

        await request(getTestApp())
            .post(`/pullups/${pullupId}/invitations`)
            .send({ invitees: [] })
            .expect(400);
    });

    it('PATCH invitation RSVP and GET rsvps includes invitee', async () => {
        const pullupId = await createPullup();

        await request(getTestApp())
            .post(`/pullups/${pullupId}/invitations`)
            .send({ invitees: [{ inviteeId: SEED_IDS.joe }] })
            .expect(201);

        const invitationId = await findInvitationId(pullupId, SEED_IDS.joe);
        expect(invitationId).to.be.a('string');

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
        const pullupId = await createPullup();

        await request(getTestApp())
            .post(`/pullups/${pullupId}/invitations`)
            .send({ invitees: [{ inviteeId: SEED_IDS.joe }] })
            .expect(201);

        await request(getTestApp())
            .patch(`/pullups/${pullupId}/invitations`)
            .send({ user_ids: [SEED_IDS.joe] })
            .expect(200);

        const invitees = await request(getTestApp())
            .get(`/pullups/${pullupId}/invitations`)
            .expect(200);

        expect(inviteeIdsOf(invitees.body)).to.not.include(SEED_IDS.joe);
    });

    it('returns 403 when Bob deletes Alice pullup', async () => {
        await request(getTestApp())
            .delete(`/pullups/${SEED_IDS.morningRun}`)
            .set(asUser(TEST_AUTH.bob))
            .expect(403);
    });
});
