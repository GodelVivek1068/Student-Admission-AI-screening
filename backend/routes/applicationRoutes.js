const express = require('express');
const router = express.Router();
const axios = require('axios');
const Application = require('../models/Application');
const auth = require('../middleware/auth');

// @route   POST /api/application
// @desc    Submit a new admission application
// @access  Private
router.post('/', auth, async (req, res) => {
    try {
        const { program, gpa, testScore, essay } = req.body;

        const newApplication = new Application({
            userId: req.user.id,
            program,
            gpa,
            testScore,
            essay
        });

        // Save preliminary application
        await newApplication.save();

        // Trigger AI Evaluation
        try {
            const aiResponse = await axios.post('http://127.0.0.1:5001/predict', {
                applicationId: newApplication._id,
                gpa,
                testScore,
                essay
            });

            if (aiResponse.data && aiResponse.data.score !== undefined) {
                newApplication.aiScreeningScore = aiResponse.data.score;
                newApplication.aiScreeningDetails = aiResponse.data.details || "AI Evaluated";
                newApplication.status = 'AI Screened';
                await newApplication.save();
            }
        } catch (aiError) {
            console.error("AI Engine Error:", aiError.message);
            // If AI engine is down, application is still submitted but marked 'Received'
        }

        res.status(201).json(newApplication);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/application
// @desc    Get user's applications (or all if admin)
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        let applications;
        if (req.user.role === 'admin') {
            applications = await Application.find().populate('userId', ['name', 'email']);
        } else {
            applications = await Application.find({ userId: req.user.id });
        }
        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/application/:id/status
// @desc    Update application status (Admin only)
// @access  Private
router.put('/:id/status', auth, async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        const { status } = req.body;
        const application = await Application.findByIdAndUpdate(
            req.params.id,
            { status, updatedAt: Date.now() },
            { new: true }
        );

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        res.json(application);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;