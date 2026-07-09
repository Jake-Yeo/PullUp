import { expect } from 'chai';
import request from 'supertest';
import { setupIntegrationTests, getTestApp } from '../helpers/setup.js';
import { SEED_IDS } from '../helpers/seed.js';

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

describe('Pullups API', () => {
    it('GET /pullups/:id returns Morning Run', async () => {
        const res = await request(getTestApp())
            .get(`/pullups/${SEED_IDS.morningRun}`)
            .expect(200);

        expect(res.body.title).to.equal('Morning Run');
    });

    it('POST /pullups creates a pullup', async () => {
        const res = await request(getTestApp())
            .post('/pullups')
            .send(validPullupBody)
            .expect(201);

        expect(res.body.id).to.be.a('string');
    });

    it('POST /pullups rejects past pullupDate', async () => {
        const res = await request(getTestApp())
            .post('/pullups')
            .send({ ...validPullupBody, pullupDate: '2020-01-01T18:00:00.000Z' })
            .expect(400);

        expect(res.body.error).to.equal('Date and time cannot be in the past.');
    });

    it('POST /pullups rejects profane title', async () => {
        const res = await request(getTestApp())
            .post('/pullups')
            .send({ ...validPullupBody, title: 'shit party' })
            .expect(400);

        expect(res.body.error).to.equal("Title contains language that isn't allowed.");
        expect(res.body.field).to.equal('title');
    });

    it('POST /pullups rejects missing invitees', async () => {
        const res = await request(getTestApp())
            .post('/pullups')
            .send({ ...validPullupBody, invitees: [] })
            .expect(400);

        expect(res.body.error).to.equal('At least one invitee is required');
    });

    it('POST /pullups creates a pullup with full location object', async () => {
        const fullLocation = {
            lat: 49.2606,
            lng: -123.246,
            address: '6200 University Blvd, Vancouver, BC',
            name: 'UBC Bookstore',
            placeId: 'ChIJtest-place-id',
        };

        const res = await request(getTestApp())
            .post('/pullups')
            .send({ ...validPullupBody, location: fullLocation })
            .expect(201);

        const getRes = await request(getTestApp())
            .get(`/pullups/${res.body.id}`)
            .expect(200);

        expect(getRes.body.location).to.deep.include(fullLocation);
    });

    it('POST /pullups creates a pullup without location', async () => {
        const { location, ...bodyWithoutLocation } = validPullupBody;

        const res = await request(getTestApp())
            .post('/pullups')
            .send(bodyWithoutLocation)
            .expect(201);

        const getRes = await request(getTestApp())
            .get(`/pullups/${res.body.id}`)
            .expect(200);

        expect(getRes.body.location).to.be.undefined;
    });

    it('PATCH /pullups/:id updates location', async () => {
        const createRes = await request(getTestApp())
            .post('/pullups')
            .send(validPullupBody)
            .expect(201);

        const updatedLocation = {
            lat: 49.28,
            lng: -123.12,
            address: '123 Main St, Vancouver, BC',
            name: 'Main St Cafe',
            placeId: 'ChIJupdated-place-id',
        };

        const patchRes = await request(getTestApp())
            .patch(`/pullups/${createRes.body.id}`)
            .send({ location: updatedLocation })
            .expect(200);

        expect(patchRes.body.location).to.deep.include(updatedLocation);
    });

    it('PATCH /pullups/:id clears location with null', async () => {
        const createRes = await request(getTestApp())
            .post('/pullups')
            .send(validPullupBody)
            .expect(201);

        const patchRes = await request(getTestApp())
            .patch(`/pullups/${createRes.body.id}`)
            .send({ location: null })
            .expect(200);

        expect(patchRes.body.location).to.be.null;
    });

    it('DELETE /pullups/:id deletes a pullup', async () => {
        const createRes = await request(getTestApp())
            .post('/pullups')
            .send(validPullupBody)
            .expect(201);

        const pullupId = createRes.body.id;

        await request(getTestApp())
            .delete(`/pullups/${pullupId}`)
            .expect(200);

        await request(getTestApp())
            .get(`/pullups/${pullupId}`)
            .expect(404);
    });
});
