// /services/complaintService.js

// This version is updated to use the new `getAiImageScores` function
// and provide a detailed rejection message.

let complaints = require('../utils/seed');
// CORRECTED: The path must go up one level from 'services' to the root.
const { getAiImageScores, getTextSimilarity } = require('../utils/api_Calling');
const fs = require('fs');

const LOCATION_RADIUS_METERS = 100;
const TEXT_SIMILARITY_THRESHOLD = 0.85;

function getDistance(coords1, coords2) {
    const R = 6371e3;
    const φ1 = coords1[1] * Math.PI/180;
    const φ2 = coords2[1] * Math.PI/180;
    const Δφ = (coords2[1]-coords1[1]) * Math.PI/180;
    const Δλ = (coords2[0]-coords1[0]) * Math.PI/180;
    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

const processAndSaveComplaint = async (complaintData, imageFile) => {
    // 1. Get both scores from the API.
    const scores = await getAiImageScores(imageFile.path);

    // 2. Compare the scores and provide a detailed rejection message if needed.
    if (scores.artificial > scores.real) {
        fs.unlinkSync(imageFile.path);
        throw new Error(
            `Complaint Status: Rejected. The uploaded image appears to be AI-generated. ` +
            `Detection Score (AI: ${scores.artificial.toFixed(2)} > Human: ${scores.real.toFixed(2)})`
        );
    }

    // --- The rest of the logic remains the same ---
    const nearbyComplaints = complaints.filter(c => {
        const distance = getDistance(c.location.coordinates, complaintData.location.coordinates);
        return distance <= LOCATION_RADIUS_METERS && (c.status === "Pending" || c.status === "In Progress");
    });

    for (const existing of nearbyComplaints) {
        if (existing.category !== complaintData.category) continue;

        const [score] = await getTextSimilarity(complaintData.description, [existing.description]);
        if (score > TEXT_SIMILARITY_THRESHOLD) {
            fs.unlinkSync(imageFile.path);
            if (!existing.reportedByUsers.includes(complaintData.author)) {
                existing.reportedByUsers.push(complaintData.author);
            }
            return { status: 'DUPLICATE', data: existing };
        }
    }

    const newComplaint = {
        ...complaintData,
        id: Date.now().toString(),
        image: { url: imageFile.path, filename: imageFile.filename },
        reportedByUsers: [complaintData.author],
        status: "Pending",
        createdAt: new Date()
    };
    complaints.push(newComplaint);
    return { status: 'NEW', data: newComplaint };
};

module.exports = { processAndSaveComplaint };