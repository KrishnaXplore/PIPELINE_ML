// /controllers/complaintsController.js

// This file does not need any changes, but is shown for context.
// The `require` statement below will now correctly import the array.

let complaints = require("../utils/seed");
const { processAndSaveComplaint } = require("../services/complaintService");

module.exports.index = async (req, res) => {
    // This line will now work correctly because `complaints` is an iterable array.
    const allComplaints = [...complaints].sort((a, b) => b.createdAt - a.createdAt);
    res.render("complaints/index", { allComplaints });
};

module.exports.renderNewForm = (req, res) => {
    res.render("complaints/new");
};

module.exports.createComplaint = async (req, res) => {
    try {
        let complaintData = req.body.complaint;
        complaintData.author = "user_placeholder_" + Math.random().toString(36).substring(7);
        
        const result = await processAndSaveComplaint(complaintData, req.file);
        res.redirect(`/complaints/${result.data.id}`);
    } catch (error) {
        console.error("Error creating complaint:", error);
        res.redirect("/complaints/new");
    }
};

module.exports.showComplaint = async (req, res) => {
    const { id } = req.params;
    const complaint = complaints.find(c => c.id === id);
    if (!complaint) {
        return res.redirect("/complaints");
    }
    res.render("complaints/show", { complaint });
};