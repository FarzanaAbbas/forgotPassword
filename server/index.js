// index.js
require('dotenv').config();
const express = require('express');
const connectDB = require('./database/connection');
const cors =require('cors');
const router = require('./routes/userRoutes');

const app = express();
app.use(express.json());
app.use(cors())

// Connect to DB
connectDB();

// Routes
app.use('/api/auth', router);

const PORT = process.env.PORT;

app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
