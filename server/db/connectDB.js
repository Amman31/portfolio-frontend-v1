const mongoose = require('mongoose');

function connectDB() {
    mongoose.connect(process.env.DATABASE_URL)
        .then(() => console.log('Connected'))
        .catch(error => console.log(error));
}

module.exports = connectDB;