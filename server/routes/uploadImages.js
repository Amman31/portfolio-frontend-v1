const express = require('express');
const Images = require('../models/Image');
const multer = require('multer');
const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.get('/:imageId', async (req, res) => {
    try {
        const image = await Images.findById(req.params.imageId);

        if (!image) {
            return res.status(404).send('Image not found');
        }

        res.setHeader('Content-Type', image.mimetype);
        res.setHeader('Content-Disposition', 'inline');

        res.send(image.buffer);
    } catch (error) {
        console.error('Error fetching image:', error);
        res.status(500).send('Server error');
    }
});

router.post('/', upload.array('images'), async (req, res) => {
    try {
        const files = req.files;

        const { originalname, encoding, mimetype, buffer } = files[0];
        const newImage = new Images({
            name: originalname,
            encoding: encoding,
            mimetype: mimetype,
            buffer: buffer
        });
        const savedImage = await newImage.save();

        res.status(200).send(savedImage);

    } catch (error) {
        console.error('Error uploading file:', error);
        res.status(500).send('Failed');
    }
});

module.exports = router;