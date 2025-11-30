//Imports
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const connectDB = require('./db/connectDB');
const topProjects = require('./routes/topProjects');
const myProjects = require('./routes/myProjects');
const mySkills = require('./routes/mySkills');
const images = require('./routes/uploadImages');

const app = express();
const allowedOrigins = ['http://127.0.0.1:5173'];

//Middlewares
app.use(express.json());
app.use(cors(allowedOrigins));
app.use(helmet());
dotenv.config();

//Database Connection
connectDB();

//Routes
app.use('/api', topProjects);
app.use('/myProjects/', myProjects);
app.use('/mySkills/', mySkills);
app.use('/images', images);


//Run Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});