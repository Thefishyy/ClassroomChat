const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {
    // 🔍 Bulletproof way to extract the user's real public IP on Render
    let clientIp = 'Unknown IP';
    
    const forwarded = socket.handshake.headers['x-forwarded-for'];
    if (forwarded) {
        // Split by comma in case it passed through multiple hops, and pick the first one
        clientIp = forwarded.split(',')[0].trim();
    } else if (socket.handshake.address) {
        clientIp = socket.handshake.address;
    }

    // Clean up local system loops if testing at home
    if (clientIp === '::1' || clientIp.includes('127.0.0.1')) {
        clientIp = 'Localhost (Your Computer)';
    }

    console.log(`[SERVER ALERT] A user connected from IP: ${clientIp}`);

    socket.on('chat message', (data) => {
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
