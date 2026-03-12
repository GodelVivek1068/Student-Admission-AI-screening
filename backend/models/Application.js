const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    program: {
        type: String,
        required: true
    },
    gpa: {
        type: Number,
        required: true
    },
    testScore: {
        type: Number,
        required: true
    },
    essay: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Received', 'Under Review', 'AI Screened', 'Approved', 'Rejected'],
        default: 'Received'
    },
    aiScreeningScore: {
        type: Number,
        default: null
    },
    aiScreeningDetails: {
        type: String,
        default: null
    },
    submittedAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Application', ApplicationSchema);
