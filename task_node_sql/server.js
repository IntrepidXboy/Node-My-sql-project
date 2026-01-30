const express = require('express');
const app = express();

require('dotenv').config();
const taskroutes = require('./routes/taskRoutes');

app.use(express.json());
app.use('/tasks', taskroutes);

const PORT = process.env.PORT;



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
});