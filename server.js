const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {
    console.log('A friend connected!');

    // Listen for the custom data package object
    socket.on('chat message', (data) => {
        // Broadcast the object (username + message text) to everyone
        io.emit('chat message', data);
    });

    socket.on('disconnect', () => {
        console.log('Someone disconnected.');
    });
});

// Look for Render's port, otherwise default to 3000 for local testing
const PORT = process.env.PORT || 3000;

http.listen(PORT, () => {
    console.log('Server is running on port ' + PORT);
});

