const mongoose = require('mongoose');

const skillsSchema = new mongoose.Schema({
    skillName: String,
    skillImage: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Images'
    },
    color: String,
    category: String
});

const Skill = mongoose.model('Skill', skillsSchema);

module.exports = Skill;