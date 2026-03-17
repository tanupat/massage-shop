const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8086;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Booking endpoint
app.post('/api/book', (req, res) => {
    const booking = {
        timestamp: new Date().toISOString(),
        ...req.body
    };
    
    // Log to console
    console.log('📨 New Booking:', JSON.stringify(booking, null, 2));
    
    // Save to file
    const logFile = path.join(__dirname, 'bookings.log');
    fs.appendFileSync(logFile, JSON.stringify(booking) + '\n');
    
    res.json({ success: true, message: 'Booking received!' });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Massage Shop Website running on port ${PORT}`);
    console.log(`🌐 http://89.167.75.243:${PORT}`);
});
