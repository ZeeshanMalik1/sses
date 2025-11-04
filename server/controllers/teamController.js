const TeamMember = require('../models/TeamMember');

// Get all team members
exports.getTeamMembers = async (req, res) => {
    try {
        const members = await TeamMember.find();
        res.json(members);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create new team member
exports.createTeamMember = async (req, res) => {
    const member = new TeamMember(req.body);
    try {
        const newMember = await member.save();
        res.status(201).json(newMember);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get single team member
exports.getTeamMember = async (req, res) => {
    try {
        const member = await TeamMember.findById(req.params.id);
        if (!member) return res.status(404).json({ message: 'Team member not found' });
        res.json(member);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update team member
exports.updateTeamMember = async (req, res) => {
    try {
        const member = await TeamMember.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!member) return res.status(404).json({ message: 'Team member not found' });
        res.json(member);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete team member
exports.deleteTeamMember = async (req, res) => {
    try {
        const member = await TeamMember.findByIdAndDelete(req.params.id);
        if (!member) return res.status(404).json({ message: 'Team member not found' });
        res.json({ message: 'Team member deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};