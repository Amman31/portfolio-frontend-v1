const express = require('express');
const Project = require('../models/Project');

const router = express.Router();

router.get('/topProjects', async (req, res) => {
    try {
        const allDataTopProjects = await Project
            .find({
                highlightProject: "yes"
            })
            .sort({ createdAt: -1 })
            .select('-createdAt');
        res.status(200).send(allDataTopProjects);
    }
    catch (err) {
        return res.status(404).send(err);
    }
});

module.exports = router;