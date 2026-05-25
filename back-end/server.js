// server.js (Backend)
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());

// The Waiter for Weather requests
app.get('/weather/:city', async (req, res) => {
    try {
        const city = req.params.city; // Grab the city from the URL
        const apiKey = process.env.WEATHER_API_KEY; // Get the hidden key
        
        // Node.js fetches the data from WeatherAPI secretly
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`);
        
        if (!response.ok) {
            throw new Error("City not found");
        }
        
        const data = await response.json();
        
        // Send the clean data back to React
        res.json(data);
        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => console.log('Weather server running!'));