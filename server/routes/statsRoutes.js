const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const TeamMember = require('../models/TeamMember');
const GalleryItem = require('../models/GalleryItem');

// Get dashboard statistics
router.get('/', async (req, res) => {
    try {
        const stats = {
            events: await Event.countDocuments(),
            team: await TeamMember.countDocuments(),
            gallery: await GalleryItem.countDocuments()
        };
        res.json(stats);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;