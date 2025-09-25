const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const complaintSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    image: {
        url: String,
        filename: String,
    },
    category: {
        type: String,
        enum: ["Streetlight", "Garbage", "Water Supply", "Other"],
        required: true,
    },
    location: {
        type: { type: String, enum: ["Point"], required: true },
        coordinates: { type: [Number], required: true }, // [longitude, latitude]
        address: String,
    },
    status: {
        type: String,
        enum: ["Pending", "In Progress", "Resolved"],
        default: "Pending",
    },
    author: { type: Schema.Types.ObjectId, ref: "User" },
    reportedByUsers: [{ type: Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

complaintSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Complaint", complaintSchema);