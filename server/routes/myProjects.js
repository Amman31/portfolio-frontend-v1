const express = require('express');
const Project = require('../models/Project');
const Image = require('../models/Image');

const router = express.Router();

router.get('/:category/:language', async (req, res) => {
    const category = req.params.category;
    const language = req.params.language;
    let allData = null;

    try {
        if (category === 'allcategories' && language === 'alllanguages') {
            allData = await Project
                .find()
                .sort({ createdAt: -1 })
                .select('-createdAt');
        }
        else if (category === 'allcategories' && language !== 'alllanguages') {
            allData = await Project
                .find({ language: language })
                .sort({ createdAt: -1 })
                .select('-createdAt');
        }
        else if (category !== 'allcategories' && language === 'alllanguages') {
            allData = await Project
                .find({ category: category })
                .sort({ createdAt: -1 })
                .select('-createdAt');
        }
        else {
            allData = await Project
                .find({ category: { $in: category }, language: language })
                .sort({ createdAt: -1 })
                .select('-createdAt');
        }
        return res.status(200).send(allData);
    }
    catch (err) {
        return res.status(404).send(err);
    }
});

router.post('/', async (req, res) => {
    const data = req.body;
    try {
        const project = new Project(data);
        const response = await project.save();
        return res.status(200).send('Project added!');
    }
    catch (err) {
        return res.status(404).send(err);
    }
});

router.delete('/:id/:imageId', async (req, res) => {
    const id = req.params.id;
    const imageId = req.params.imageId;

    try {
        await Project.findOneAndDelete({ _id: id }).exec();
        await Image.findOneAndDelete({ _id: imageId }).exec();
        return res.send('Deleted..');
    }
    catch (err) {
        return res.status(404).send(err);
    }
});

module.exports = router;