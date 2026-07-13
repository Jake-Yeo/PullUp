db = db.getSiblingDB(process.env.MONGO_INITDB_DATABASE);

// Drop existing data to avoid duplicate key errors on rerun
db.users.deleteMany({});
db.pullups.deleteMany({});
db.friendrequests.deleteMany({});
db.photos.deleteMany({});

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
const user5Id = ObjectId("000000000000000000000005");
const user6Id = ObjectId("000000000000000000000006");
const circle1Id = ObjectId("000000000000000000000011");
const circle2Id = ObjectId("000000000000000000000012");
const circle3Id = ObjectId("000000000000000000000013");
const request1Id = ObjectId("000000000000000000000021");
const request2Id = ObjectId("000000000000000000000022");
const pullup1Id = ObjectId("000000000000000000000031");
const pullup2Id = ObjectId("000000000000000000000032");
const pullup3Id = ObjectId("000000000000000000000033");
const image1Id = ObjectId("000000000000000000000001");
const image2Id = ObjectId("000000000000000000000002");
const image3Id = ObjectId("000000000000000000000003");

db.users.insertMany([
    {
        _id: user1Id,
        name: "Alice",
        username: "BorderAlice",
        authId: "auth0|6a50a6f0ca7024dab33e7fda",
        email: "alice@example.com",
        age: 25,
        friends: [user3Id, user5Id, user6Id],
        socialCircles: [
            { _id: circle1Id, name: "Alice's Run Club", members: [user3Id] },
            { _id: circle2Id, name: "Study Buddies", members: [user3Id, user5Id] },
            { _id: circle3Id, name: "Weekend Crew", members: [user3Id, user6Id] },
        ],
    },
    { _id: user2Id, authId: "auth0|6a50a77c819f85c20a6efbb2", username: "PainterBob", name: "Bobby", email: "bobby@example.com", age: 28, friends: [], socialCircles: [] },
    { _id: user3Id, authId: "auth0|6a50a791ca7024dab33e8052", username: "SingerCharlie", name: "Charlie", email: "charlie@example.com", age: 30, friends: [user1Id], socialCircles: [] },
    { _id: user4Id, authId: "auth0|6a50a7adca7024dab33e8066", username: "HungryJoey", name: "Joey", email: "joey@example.com", age: 34, friends: [], socialCircles: [] },
    { _id: user5Id, authId: "auth0|6a50a7c1819f85c20a6efbe4", username: "PrincessDiana", name: "Diana", email: "diana@example.com", age: 27, friends: [user1Id], socialCircles: [] },
    { _id: user6Id, authId: "auth0|6a50a7daca7024dab33e808c", username: "IvyAvery", name: "Avery", email: "avery@example.com", age: 29, friends: [user1Id], socialCircles: [] },
]);

db.friendrequests.insertMany([
    { _id: request1Id, requesterId: user1Id, requesteeId: user2Id },
    { _id: request2Id, requesterId: user4Id, requesteeId: user1Id }
]);

// Note: This script does not have the capability to add back delete photos on S3. If testing any endpoint that modifies
// the fileKey on S3, please manually restore the photo
db.photos.insertMany([{
    _id : image1Id,
    creator: user1Id,
    fileKey: "test_photo1.jpg",
    reactions: []
},
{
    _id : image2Id,
    creator: user1Id,
    fileKey: "test_photo2.jpg",
    reactions: []
},
{
    _id : image3Id,
    creator: user1Id,
    fileKey: "test_photo3.jpg",
    reactions: []
}]);

db.pullups.insertMany([{
    _id: pullup1Id,
    title: "Morning Run",
    pullupDate: new Date("2026-07-09T10:00:00Z"),
    allowPlusOnes: true,
    creator: user1Id,
    location: {
        lat: 49.2606,
        lng: -123.246,
        address: "6200 University Blvd, Vancouver, BC V6T 1Z4, Canada",
        name: "UBC Bookstore",
        placeId: "ChIJdemo-ubc-bookstore",
    },
    invitees: [
        { inviteeId: user2Id, rsvp: false },
        { inviteeId: user1Id, rsvp: false },
        { inviteeId: user3Id, rsvp: true }
    ],
    photos: [image1Id, image2Id, image3Id]
},
{
    _id: pullup2Id,
    title: "Movie Night",
    pullupDate: new Date("2026-08-23T10:20:00Z"),
    allowPlusOnes: true,
    creator: user2Id,
    location: {
        lat: 49.2665,
        lng: -123.2356,
        address: "4555 W 10th Ave, Vancouver, BC V6R 2J4, Canada",
        name: "Cineplex Cinemas Fifth Avenue",
        placeId: "ChIJdemo-cineplex-fifth",
    },
    invitees: [
        { inviteeId: user1Id, rsvp: false },
        { inviteeId: user3Id, rsvp: true },
        { inviteeId: user2Id, rsvp: true }
    ],
    photos: []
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
    photos: []
}
]);

print("Seed data successfully inserted!");