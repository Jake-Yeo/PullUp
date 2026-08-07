import { expect } from 'chai';
import { moderatePullupFields } from '../../utils/moderateContent.js';

describe('moderatePullupFields', () => {
    it('returns no violations for clean title and description', () => {
        const violations = moderatePullupFields({
            title: 'Library Study Session',
            description: 'Quiet study at IKB',
        });
        expect(violations).to.deep.equal([]);
    });

    it('flags profane title', () => {
        const violations = moderatePullupFields({
            title: 'shit party',
            description: 'A normal description',
        });
        expect(violations).to.have.lengthOf(1);
        expect(violations[0].field).to.equal('title');
        expect(violations[0].message).to.equal("Title contains language that isn't allowed.");
    });

    it('flags profane description', () => {
        const violations = moderatePullupFields({
            title: 'Clean Title',
            description: 'what the fuck',
        });
        expect(violations).to.have.lengthOf(1);
        expect(violations[0].field).to.equal('description');
        expect(violations[0].message).to.equal("Description contains language that isn't allowed.");
    });

    it('flags violent language in title', () => {
        const violations = moderatePullupFields({
            title: 'Bring a weapon to the party',
            description: 'A normal description',
        });
        expect(violations).to.have.lengthOf(1);
        expect(violations[0].field).to.equal('title');
    });

    it('flags violent language in description', () => {
        const violations = moderatePullupFields({
            title: 'Clean Title',
            description: 'bring a knife for the cake',
        });
        expect(violations).to.have.lengthOf(1);
        expect(violations[0].field).to.equal('description');
    });
});
