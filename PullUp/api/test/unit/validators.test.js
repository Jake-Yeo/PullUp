import { expect } from 'chai';
import {
    validateUserParam,
    validatePullupId,
    validateSocialCircleParam,
    validateInvitationId,
    validatePhotoId,
    validateReactionPatchBody,
    validateUploadPhotoBody,
} from '../../middleware/validators.js';
import { storageService } from '../../services/s3StorageService.js';

function createMockRes() {
    const res = {
        statusCode: null,
        body: null,
    };
    res.status = (code) => {
        res.statusCode = code;
        return res;
    };
    res.json = (body) => {
        res.body = body;
        return res;
    };
    return res;
}

describe('validateUserParam', () => {
    it('returns 400 for invalid ObjectId', () => {
        const req = { params: { user_id: 'invalid-id' } };
        const res = createMockRes();
        let nextCalled = false;

        validateUserParam(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.false;
        expect(res.statusCode).to.equal(400);
        expect(res.body.error).to.equal('Invalid user_id format');
    });

    it('returns 400 for empty user_id', () => {
        const req = { params: { user_id: '   ' } };
        const res = createMockRes();
        let nextCalled = false;

        validateUserParam(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.false;
        expect(res.statusCode).to.equal(400);
        expect(res.body.error).to.equal('Empty user_id');
    });

    it('calls next and sets validatedUserId for valid ObjectId', () => {
        const userId = '000000000000000000000001';
        const req = { params: { user_id: userId } };
        const res = createMockRes();
        let nextCalled = false;

        validateUserParam(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.true;
        expect(req.validatedUserId).to.equal(userId);
    });
});

describe('validatePullupId', () => {
    it('returns 400 for invalid pullup id', () => {
        const req = { params: { pullup_id: 'not-an-id' } };
        const res = createMockRes();
        let nextCalled = false;

        validatePullupId(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.false;
        expect(res.statusCode).to.equal(400);
        expect(res.body.error).to.equal('Invalid Pullup ID');
    });

    it('calls next for valid ObjectId format', () => {
        const req = { params: { pullup_id: '000000000000000000000031' } };
        const res = createMockRes();
        let nextCalled = false;

        validatePullupId(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.true;
    });
});

describe('validateSocialCircleParam', () => {
    it('returns 400 for missing social_circle_id', () => {
        const req = { params: {} };
        const res = createMockRes();
        let nextCalled = false;

        validateSocialCircleParam(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.false;
        expect(res.statusCode).to.equal(400);
        expect(res.body.error).to.equal('Missing social_circle_id');
    });

    it('returns 400 for invalid social_circle_id', () => {
        const req = { params: { social_circle_id: 'bad' } };
        const res = createMockRes();
        let nextCalled = false;

        validateSocialCircleParam(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.false;
        expect(res.statusCode).to.equal(400);
        expect(res.body.error).to.equal('Invalid social_circle_id format');
    });

    it('calls next and sets validatedSocialCircleId', () => {
        const circleId = '000000000000000000000011';
        const req = { params: { social_circle_id: circleId } };
        const res = createMockRes();
        let nextCalled = false;

        validateSocialCircleParam(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.true;
        expect(req.validatedSocialCircleId).to.equal(circleId);
    });
});

describe('validateInvitationId', () => {
    it('returns 400 for invalid invitation id', () => {
        const req = { params: { invitation_id: 'nope' } };
        const res = createMockRes();
        let nextCalled = false;

        validateInvitationId(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.false;
        expect(res.statusCode).to.equal(400);
        expect(res.body.error).to.equal('Invalid Invitation ID');
    });

    it('calls next for valid invitation id', () => {
        const req = { params: { invitation_id: '000000000000000000000099' } };
        const res = createMockRes();
        let nextCalled = false;

        validateInvitationId(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.true;
    });
});

describe('validatePhotoId', () => {
    it('returns 400 for invalid photo id', () => {
        const req = { params: { photo_id: 'bad-photo' } };
        const res = createMockRes();
        let nextCalled = false;

        validatePhotoId(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.false;
        expect(res.statusCode).to.equal(400);
        expect(res.body.error).to.equal('Invalid Photo ID');
    });

    it('calls next for valid photo id', () => {
        const req = { params: { photo_id: '000000000000000000000041' } };
        const res = createMockRes();
        let nextCalled = false;

        validatePhotoId(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.true;
    });
});

describe('validateReactionPatchBody', () => {
    it('returns 400 for invalid action', () => {
        const req = {
            body: {
                action: 'toggle',
                reaction: 'heart',
                reactor: '000000000000000000000001',
            },
        };
        const res = createMockRes();
        let nextCalled = false;

        validateReactionPatchBody(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.false;
        expect(res.statusCode).to.equal(400);
    });

    it('calls next for valid reaction body', () => {
        const req = {
            body: {
                action: 'add',
                reaction: 'fire',
                reactor: '000000000000000000000001',
            },
        };
        const res = createMockRes();
        let nextCalled = false;

        validateReactionPatchBody(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.true;
    });
});

describe('validateUploadPhotoBody', () => {
    it('returns 415 for disallowed mime type', async () => {
        const req = {
            body: {
                mimeType: 'image/gif',
                creator: '000000000000000000000001',
                fileSize: 1000,
                dateTaken: '2026-08-01T12:00:00.000Z',
            },
        };
        const res = createMockRes();
        let nextCalled = false;

        await validateUploadPhotoBody(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.false;
        expect(res.statusCode).to.equal(415);
    });

    it('returns 400 when file exceeds max size', async () => {
        const req = {
            body: {
                mimeType: 'image/jpeg',
                creator: '000000000000000000000001',
                fileSize: storageService.maxFileSize + 1,
                dateTaken: '2026-08-01T12:00:00.000Z',
            },
        };
        const res = createMockRes();
        let nextCalled = false;

        await validateUploadPhotoBody(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.false;
        expect(res.statusCode).to.equal(400);
    });

    it('calls next for valid upload body', async () => {
        const req = {
            body: {
                mimeType: 'image/png',
                creator: '000000000000000000000001',
                fileSize: 1024,
                dateTaken: '2026-08-01T12:00:00.000Z',
            },
        };
        const res = createMockRes();
        let nextCalled = false;

        await validateUploadPhotoBody(req, res, () => { nextCalled = true; });

        expect(nextCalled).to.be.true;
    });
});
