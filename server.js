const express = require('express');
const app = express();
require('dotenv').config(); // It loads environment variables from a .env file into process.env so your app can use them securely.
const empRoute = require('./routes/empRoutes.js');

const PORT = process.env.PORT; //It stores the value of the PORT environment variable (from process.env) into a constant named PORT.


const { error } = require('console');

app.use(express.json());
app.use('/employee', empRoute);



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
});

