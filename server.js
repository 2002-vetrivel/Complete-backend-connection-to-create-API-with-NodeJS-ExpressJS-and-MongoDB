const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const cors = require('cors');
const mongoose = require('mongoose');
const routes = require('./routes/dbroutes');
require('dotenv').config();

app.use(cors());
app.use(express.json());

app.use('/data', routes);

app.use((req, res) => 
{
    res.status(404).json({message : 'Route not Found!'});
});

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('MongoDB is successfully connected');
})
.catch((error) => 
{
     console.log(`Internal server error!`, error);
});

app.get('/', (request, response) => 
{
    response.send('MongoDB server is running!');
});


app.listen(PORT, () =>
{
    console.log(`Server is running on PORT => http://localhost:${PORT}`);
});