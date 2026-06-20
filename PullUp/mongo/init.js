db = db.getSiblingDB(process.env.MONGO_INITDB_DATABASE);

// Drop existing data to avoid duplicate key errors on rerun
db.users.deleteMany({});
db.pullups.deleteMany({});
db.friendrequests.deleteMany({});

try {
    db.createUser({
        user: "user",
        pwd: "password",
        roles: ["readWrite"],
    });
} catch (e) {
    if (!e.message.includes("already exists")) {
        throw e;
    }
}

const user1Id = ObjectId("000000000000000000000001");
const user2Id = ObjectId("000000000000000000000002");
const user3Id = ObjectId("000000000000000000000003");
const user4Id = ObjectId("000000000000000000000004");
const circle1Id = ObjectId("000000000000000000000011");
const request1Id = ObjectId("000000000000000000000021");
const request2Id = ObjectId("000000000000000000000022");
const pullup1Id = ObjectId("000000000000000000000031");
const pullup2Id = ObjectId("000000000000000000000032");
const pullup3Id = ObjectId("000000000000000000000033");

db.users.insertMany([
    { _id: user1Id, name: "Alice", email: "alice@example.com", age: 25, friends: [user3Id], socialCircles: [{ _id: circle1Id, name: "Alice's Run Club", members: [user3Id] }] },
    { _id: user2Id, name: "Bob", email: "bob@example.com", age: 28, friends: [], socialCircles: [] },
    { _id: user3Id, name: "Charlie", email: "charlie@example.com", age: 30, friends: [user1Id], socialCircles: [] },
    { _id: user4Id, name: "Joe", email: "joe@example.com", age: 34, friends: [], socialCircles: [] }
]);

db.friendrequests.insertMany([
    { _id: request1Id, requesterId: user1Id, requesteeId: user2Id },
    { _id: request2Id, requesterId: user4Id, requesteeId: user1Id }
]);

db.pullups.insertMany([{
    _id: pullup1Id,
    title: "Morning Run",
    pullupDate: new Date("2026-06-25T10:00:00Z"),
    allowPlusOnes: true,
    creator: user1Id,
    invitees: [
        { inviteeId: user2Id, rsvp: false },
        { inviteeId: user1Id, rsvp: false },
        { inviteeId: user3Id, rsvp: true }
    ],
    album: {}
},
{
    _id: pullup2Id,
    title: "Movie Night",
    pullupDate: new Date("2026-08-23T10:20:00Z"),
    allowPlusOnes: true,
    creator: user2Id,
    invitees: [
        { inviteeId: user1Id, rsvp: false },
        { inviteeId: user3Id, rsvp: true },
        { inviteeId: user2Id, rsvp: true }
    ],
    album: {}
},
{
    _id: pullup3Id,
    title: "Study Session",
    pullupDate: new Date("2026-09-23T10:21:00Z"),
    allowPlusOnes: true,
    creator: user3Id,
    invitees: [
        { inviteeId: user1Id, rsvp: true },
        { inviteeId: user3Id, rsvp: true },
        { inviteeId: user2Id, rsvp: false }
    ],
    album: {}
}
]);

print("Seed data successfully inserted!");