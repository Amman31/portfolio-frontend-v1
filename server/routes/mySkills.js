const express = require('express');
const Skill = require('../models/Skill');
const Image = require('../models/Image');

const router = express.Router();

router.get('/:category', async (req, res) => {
    const category = req.params.category;
    try {
        if (category === 'all') {
            return res.status(200).send(await Skill.find())
        }
        else {
            const skillData = await Skill.find({ category: category });
            return res.status(200).send(skillData);
        }
    }
    catch (err) {
        return res.status(404).send(err);
    }
});

router.post('/', async (req, res) => {
    const data = req.body;
    try {
        const skill = new Skill(data);
        const response = await skill.save();
        return res.status(200).send('Skill added!');
    }
    catch (err) {
        return res.status(404).send(err);
    }
});

router.delete('/:id/:imageId', async (req, res) => {
    const id = req.params.id;
    const imageId = req.params.imageId;

    try {
        await Skill.findOneAndDelete({ _id: id }).exec();
        await Image.findOneAndDelete({_id: imageId}).exec();
        return res.send('Deleted..');
    }
    catch (err) {
        return res.status(404).send(err);
    }
});

module.exports = router;