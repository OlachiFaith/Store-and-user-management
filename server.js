const express = require('express');
require('dotenv').config();
const sequelize = require('./database/database');
const PORT = process.env.PORT || 2233
const app = express();
const userRouter = require('./routes/userRouter');
const storeRouter = require('./routes/storeRouter');

app.use(express.json());

app.use(userRouter);
app.use(storeRouter);

const database = async () => {
    try {
        sequelize.authenticate();
        console.log('Connected to database successfully');
        
    } catch (error) {
        console.log('Error connecting to database', error.message);
    }
}

database()

app.listen(PORT, ()=> {
    console.log(`Server running on port: ${PORT}`);
    
})