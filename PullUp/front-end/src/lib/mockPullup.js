import { MOCK_USER, MOCK_FRIENDS } from './mockUser';

export const MOCK_PULLUPS = [
  {
    _id: "pullup-1-sunset",
    title: "Sunset Picnic",
    pullupDate: new Date("2026-07-01T21:00:00Z").toLocaleDateString(),
    allowPlusOnes: true,
    description: "Bringing snacks and drinks to watch the sunset!",
    location: {
      lat: 49.2587,
      lng: -123.2625
    },
    locationName: "Wreck Beach, University Endowment Lands",
    creator: {
      _id: MOCK_USER.id,
      name: MOCK_USER.name,
    },
    invitees: [
      { inviteeId: MOCK_FRIENDS[0], rsvp: true },  // Molly (Going)
      { inviteeId: MOCK_FRIENDS[1], rsvp: false }, // Jake (Not RSVP'd)
      { inviteeId: MOCK_FRIENDS[2], rsvp: true }   // Heaton (Going)
    ]
  },
  {
    _id: "pullup-2-meeting",
    title: "Weekly Meeting",
    pullupDate: new Date("2026-06-09T16:30:00Z").toLocaleDateString(),
    allowPlusOnes: false,
    description: "Team 10 status update and design review.",
    location: {
      lat: 49.2612,
      lng: -123.2483
    },
    locationName: "MCLD 2012, UBC",
    creator: {
      _id: MOCK_FRIENDS[1].id,
      name: MOCK_FRIENDS[1].name, // Hosted by Jake
    },
    invitees: [ // fyi: This mock isn't right inviteeId returned from backend is an ObjectId not an object
      { inviteeId: { id: MOCK_USER.id, name: MOCK_USER.name }, rsvp: false }, // User invited but hasn't RSVP'd
      { inviteeId: MOCK_FRIENDS[3], rsvp: true }, // David
      { inviteeId: MOCK_FRIENDS[4], rsvp: true }, // Daniel
      { inviteeId: MOCK_FRIENDS[0], rsvp: false } // Molly
    ]
  },
  {
    _id: "pullup-3-hike",
    title: "Hike",
    pullupDate: new Date("2026-06-13T10:00:00Z").toLocaleDateString(),
    allowPlusOnes: true,
    description: "Grind!",
    location: {
      lat: 49.3804,
      lng: -123.0818
    },
    locationName: "Grouse Mountain",
    creator: {
      _id: MOCK_FRIENDS[2].id,
      name: MOCK_FRIENDS[2].name, // Hosted by Heaton
    },
    invitees: [
      { inviteeId: { id: MOCK_USER.id, name: MOCK_USER.name }, rsvp: true }, // User is going
      { inviteeId: MOCK_FRIENDS[0], rsvp: true },
      { inviteeId: MOCK_FRIENDS[5], rsvp: true },
      { inviteeId: MOCK_FRIENDS[6], rsvp: false }
    ]
  },
  {
    _id: "pullup-4-game",
    title: "Game Night",
    pullupDate: new Date("2026-06-14T19:00:00Z").toLocaleDateString(),
    allowPlusOnes: true,
    description: "Board games and snacks",
    location: {
      lat: 49.2536,
      lng: -123.2384
    },
    locationName: "Wesbrook, Vancouver",
    creator: {
      _id: "user-johndoe",
      name: "John Doe", // Host from the screenshot
    },
    invitees: [
      { inviteeId: { id: MOCK_USER.id, name: MOCK_USER.name }, rsvp: false },
      { inviteeId: MOCK_FRIENDS[5], rsvp: true },  // Friend A
      { inviteeId: MOCK_FRIENDS[6], rsvp: true },  // Friend B
      { inviteeId: MOCK_FRIENDS[7], rsvp: true },  // Friend C
      { inviteeId: MOCK_FRIENDS[8], rsvp: true },  // Friend D
      { inviteeId: MOCK_FRIENDS[9], rsvp: false }  // Friend E
    ]
  }
];