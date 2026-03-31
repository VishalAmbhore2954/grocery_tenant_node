import express from 'express';
import dotenv from 'dotenv';
import createDB from './config/database.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

createDB();

app.get('/', (req, res) => {
    res.send('Welcome to the Grocery Store Backend!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
