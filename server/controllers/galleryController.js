const GalleryItem = require('../models/GalleryItem');

// Get all gallery items
exports.getGalleryItems = async (req, res) => {
    try {
        const items = await GalleryItem.find();
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create new gallery item
exports.createGalleryItem = async (req, res) => {
    const item = new GalleryItem(req.body);
    try {
        const newItem = await item.save();
        res.status(201).json(newItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get single gallery item
exports.getGalleryItem = async (req, res) => {
    try {
        const item = await GalleryItem.findById(req.params.id);
        if (!item) return res.status(404).json({ message: 'Gallery item not found' });
        res.json(item);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update gallery item
exports.updateGalleryItem = async (req, res) => {
    try {
        const item = await GalleryItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!item) return res.status(404).json({ message: 'Gallery item not found' });
        res.json(item);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete gallery item
exports.deleteGalleryItem = async (req, res) => {
    try {
        const item = await GalleryItem.findByIdAndDelete(req.params.id);
        if (!item) return res.status(404).json({ message: 'Gallery item not found' });
        res.json({ message: 'Gallery item deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};