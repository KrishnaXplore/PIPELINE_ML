// /utils/seed.js

// This array acts as our in-memory database.
// I've renamed the variable from `sampleComplaints` to `complaints` for consistency.
let complaints = [
    {
        id: "1",
        title: "Garbage overflowing near MG Road",
        description: "Waste bins have not been emptied for 4 days.",
        category: "Garbage",
        location: {
            type: "Point",
            coordinates: [77.6102, 12.9716],
            address: "MG Road, Bengaluru, Karnataka",
        },
        status: "Pending",
        image: { url: 'uploads/sample1.jpg' },
        createdAt: new Date("2025-09-17T11:00:00.000Z"),
        author: "user_1a2b",
        reportedByUsers: ["user_1a2b"],
    },
    {
        id: "2",
        title: "Streetlight not functioning near Brigade Road",
        description: "Streetlight keeps flickering at night.",
        category: "Streetlight",
        location: {
            type: "Point",
            coordinates: [77.5651, 13.0321],
            address: "Brigade Road, Bengaluru, Karnataka",
        },
        status: "In Progress",
        image: { url: 'uploads/sample2.jpg' },
        createdAt: new Date("2025-09-16T20:00:00.000Z"),
        author: "user_3c4d",
        reportedByUsers: ["user_3c4d"],
    },
    // Add the rest of your sample data here...
];

// CORRECTED: This now exports the array directly.
module.exports = complaints;