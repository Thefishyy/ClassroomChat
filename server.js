const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {
    // 🔍 Grab the client's IP address
    // Behind cloud hosts like Render, the real IP is forwarded in 'x-forwarded-for'
    let clientIp = socket.handshake.headers['x-forwarded-for'] || socket.handshake.address;
    
    // Clean up the IP format if it shows IPv6 localhost shortcuts (like ::1 or ::ffff:)
    if (clientIp === '::1' || clientIp.includes('127.0.0.1')) {
        clientIp = 'Localhost (Your Computer)';
    }

    console.log(`[SERVER ALERT] A user connected from IP: ${clientIp}`);

    // Listen for the custom data package object
    socket.on('chat message', (data) => {
        // Broadcast the object (username + message text) to everyone
        io.emit('chat message', data);
    });

    socket.on('disconnect', () => {
        console.log(`User from ${clientIp} disconnected.`);
    });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log('Server is running on port ' + PORT);
});
