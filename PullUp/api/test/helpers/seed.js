import mongoose from 'mongoose';
import User from '../../models/User.js';
import FriendRequest from '../../models/FriendRequest.js';
import { Pullup } from '../../models/Pullup.js';
import { Photo } from '../../models/Photo.js';

const id = (hex) => new mongoose.Types.ObjectId(hex);

export const SEED_IDS = {
    alice: '000000000000000000000001',
    bob: '000000000000000000000002',
    charlie: '000000000000000000000003',
    joe: '000000000000000000000004',
    diana: '000000000000000000000005',
    eve: '000000000000000000000006',
    circle1: '000000000000000000000011',
    circle2: '000000000000000000000012',
    circle3: '000000000000000000000013',
    request1: '000000000000000000000021',
    request2: '000000000000000000000022',
    morningRun: '000000000000000000000031',
    movieNight: '000000000000000000000032',
    studySession: '000000000000000000000033',
};

export async function seedDatabase() {
    await Promise.all([
        User.deleteMany({}),
        Pullup.deleteMany({}),
        FriendRequest.deleteMany({}),
        Photo.deleteMany({}),
    ]);

    const user1Id = id(SEED_IDS.alice);
    const user2Id = id(SEED_IDS.bob);
    const user3Id = id(SEED_IDS.charlie);
    const user4Id = id(SEED_IDS.joe);
    const user5Id = id(SEED_IDS.diana);
    const user6Id = id(SEED_IDS.eve);

    await User.insertMany([
        {
            _id: user1Id,
            name: 'Alice',
            username: 'BorderAlice',
            authId: 'auth0|6a50a6f0ca7024dab33e7fda',
            email: 'alice@example.com',
            age: 25,
            friends: [user3Id, user5Id, user6Id],
            socialCircles: [
                { _id: id(SEED_IDS.circle1), name: "Alice's Run Club", members: [user3Id] },
                { _id: id(SEED_IDS.circle2), name: 'Study Buddies', members: [user3Id, user5Id] },
                { _id: id(SEED_IDS.circle3), name: 'Weekend Crew', members: [user3Id, user6Id] },
            ],
        },
        {
            _id: user2Id,
            name: 'Bob',
            username: 'PainterBob',
            authId: 'auth0|6a50a77c819f85c20a6efbb2',
            email: 'bob@example.com',
            age: 28,
            friends: [],
            socialCircles: [],
        },
        {
            _id: user3Id,
            name: 'Charlie',
            username: 'SingerCharlie',
            authId: 'auth0|6a50a791ca7024dab33e8052',
            email: 'charlie@example.com',
            age: 30,
            friends: [user1Id],
            socialCircles: [],
        },
        {
            _id: user4Id,
            name: 'Joe',
            username: 'HungryJoey',
            authId: 'auth0|6a50a7adca7024dab33e8066',
            email: 'joe@example.com',
            age: 34,
            friends: [],
            socialCircles: [],
        },
        {
            _id: user5Id,
            name: 'Diana',
            username: 'PrincessDiana',
            authId: 'auth0|6a50a7c1819f85c20a6efbe4',
            email: 'diana@example.com',
            age: 27,
            friends: [user1Id],
            socialCircles: [],
        },
        {
            _id: user6Id,
            name: 'Eve',
            username: 'IvyAvery',
            authId: 'auth0|6a50a7daca7024dab33e808c',
            email: 'eve@example.com',
            age: 29,
            friends: [user1Id],
            socialCircles: [],
        },
    ]);

    await FriendRequest.insertMany([
        { _id: id(SEED_IDS.request1), requesterId: user1Id, requesteeId: user2Id },
        { _id: id(SEED_IDS.request2), requesterId: user4Id, requesteeId: user1Id },
    ]);

    await Pullup.insertMany([
        {
            _id: id(SEED_IDS.morningRun),
            title: 'Morning Run',
            pullupDate: new Date('2026-06-25T10:00:00.000Z'),
            allowPlusOnes: true,
            creator: user1Id,
            location: {
                lat: 49.2606,
                lng: -123.246,
                address: '6200 University Blvd, Vancouver, BC V6T 1Z4, Canada',
                name: 'UBC Bookstore',
                placeId: 'ChIJdemo-ubc-bookstore',
            },
            invitees: [
                { inviteeId: user2Id, rsvp: false },
                { inviteeId: user1Id, rsvp: false },
                { inviteeId: user3Id, rsvp: true },
            ],
            photos: [],
        },
        {
            _id: id(SEED_IDS.movieNight),
            title: 'Movie Night',
            pullupDate: new Date('2026-08-23T10:20:00.000Z'),
            allowPlusOnes: true,
            creator: user2Id,
            location: {
                lat: 49.2665,
                lng: -123.2356,
                address: '4555 W 10th Ave, Vancouver, BC V6R 2J4, Canada',
                name: 'Cineplex Cinemas Fifth Avenue',
                placeId: 'ChIJdemo-cineplex-fifth',
            },
            invitees: [
                { inviteeId: user1Id, rsvp: false },
                { inviteeId: user3Id, rsvp: true },
                { inviteeId: user2Id, rsvp: true },
            ],
            photos: [],
        },
        {
            _id: id(SEED_IDS.studySession),
            title: 'Study Session',
            pullupDate: new Date('2026-09-23T10:21:00.000Z'),
            allowPlusOnes: true,
            creator: user3Id,
            invitees: [
                { inviteeId: user1Id, rsvp: true },
                { inviteeId: user3Id, rsvp: true },
                { inviteeId: user2Id, rsvp: false },
            ],
            photos: [],
        },
    ]);
}
