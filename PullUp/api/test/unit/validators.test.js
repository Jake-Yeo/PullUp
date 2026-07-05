import { expect } from 'chai';
import {
    validateUserParam,
    validatePullupId,
} from '../../middleware/validators.js';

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
