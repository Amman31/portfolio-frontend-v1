const mongoose = require('mongoose');

const projectsSchema = new mongoose.Schema({
    title: String,
    description: String,
    image: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Images'
    },
    category: [String],
    githubRepoLink: String,
    liveDemoLink: String,
    builtWith: [String],
    language: String,
    highlightProject: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Project = mongoose.model('Project', projectsSchema);

module.exports = Project;