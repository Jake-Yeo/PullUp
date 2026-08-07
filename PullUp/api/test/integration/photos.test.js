import { expect } from 'chai';
import request from 'supertest';
import { setupIntegrationTests, getTestApp } from '../helpers/setup.js';
import { SEED_IDS } from '../helpers/seed.js';
import { storageService } from '../../services/s3StorageService.js';

setupIntegrationTests();

const originals = {
    getDownloadUrl: storageService.getDownloadUrl.bind(storageService),
    getUploadUrl: storageService.getUploadUrl.bind(storageService),
    deleteFile: storageService.deleteFile.bind(storageService),
};

beforeEach(() => {
    storageService.getDownloadUrl = async () => 'https://example.test/download';
    storageService.getUploadUrl = async () => ({
        url: 'https://example.test/upload',
        fields: { key: 'mock-key' },
    });
    storageService.deleteFile = async () => {};
});

after(() => {
    storageService.getDownloadUrl = originals.getDownloadUrl;
    storageService.getUploadUrl = originals.getUploadUrl;
    storageService.deleteFile = originals.deleteFile;
});

describe('Photos API', () => {
    async function uploadPhoto(pullupId = SEED_IDS.morningRun, creator = SEED_IDS.alice) {
        const res = await request(getTestApp())
            .post(`/pullups/${pullupId}/photos`)
            .send({
                mimeType: 'image/jpeg',
                creator,
                fileSize: 2048,
                dateTaken: '2026-08-01T12:00:00.000Z',
            })
            .expect(201);

        return res.body;
    }

    it('POST /pullups/:id/photos returns photo id and mocked upload URL', async () => {
        const body = await uploadPhoto();

        expect(body.id).to.be.a('string');
        expect(body.presignedUrl).to.deep.equal({
            url: 'https://example.test/upload',
            fields: { key: 'mock-key' },
        });
    });

    it('GET /pullups/:id/photos lists uploaded photos', async () => {
        const uploaded = await uploadPhoto();

        const res = await request(getTestApp())
            .get(`/pullups/${SEED_IDS.morningRun}/photos`)
            .expect(200);

        expect(res.body.length).to.be.at.least(1);
        const match = res.body.find((p) => String(p.id) === String(uploaded.id));
        expect(match).to.exist;
        expect(match.presignedUrl).to.equal('https://example.test/download');
    });

    it('GET /photos/:id returns download URL and reactions', async () => {
        const uploaded = await uploadPhoto();

        const res = await request(getTestApp())
            .get(`/photos/${uploaded.id}`)
            .expect(200);

        expect(res.body.presignedUrl).to.equal('https://example.test/download');
        expect(res.body.reactions).to.be.an('array');
    });

    it('PATCH /photos/:id/reactions adds and removes a reaction', async () => {
        const uploaded = await uploadPhoto();

        const addRes = await request(getTestApp())
            .patch(`/photos/${uploaded.id}/reactions`)
            .send({
                action: 'add',
                reaction: 'heart',
                reactor: SEED_IDS.charlie,
            })
            .expect(200);

        expect(addRes.body.reactions.length).to.equal(1);
        expect(addRes.body.reactions[0].reaction).to.equal('heart');

        const removeRes = await request(getTestApp())
            .patch(`/photos/${uploaded.id}/reactions`)
            .send({
                action: 'remove',
                reaction: 'heart',
                reactor: SEED_IDS.charlie,
            })
            .expect(200);

        expect(removeRes.body.reactions.length).to.equal(0);
    });

    it('DELETE /photos/:id deletes photo', async () => {
        const uploaded = await uploadPhoto();

        await request(getTestApp())
            .delete(`/photos/${uploaded.id}`)
            .expect(200);

        await request(getTestApp())
            .get(`/photos/${uploaded.id}`)
            .expect(404);
    });

    it('POST rejects invalid mime type', async () => {
        await request(getTestApp())
            .post(`/pullups/${SEED_IDS.morningRun}/photos`)
            .send({
                mimeType: 'application/pdf',
                creator: SEED_IDS.alice,
                fileSize: 1000,
                dateTaken: '2026-08-01T12:00:00.000Z',
            })
            .expect(415);
    });

    it('POST rejects oversized file', async () => {
        await request(getTestApp())
            .post(`/pullups/${SEED_IDS.morningRun}/photos`)
            .send({
                mimeType: 'image/png',
                creator: SEED_IDS.alice,
                fileSize: storageService.maxFileSize + 10,
                dateTaken: '2026-08-01T12:00:00.000Z',
            })
            .expect(400);
    });
});
