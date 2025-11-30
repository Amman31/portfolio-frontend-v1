const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
    name: String,
    encoding: String,
    mimetype: String,
    buffer: Buffer
})

const Images = mongoose.model('Images', imageSchema);

module.exports = Images;
