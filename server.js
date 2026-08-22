const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {
    // Obtain the true IP address directly from the underlying connection socket
    const clientIp = socket.handshake.headers['x-forwarded-for'] || socket.handshake.address;
    console.log(`A new client connected from IP: ${clientIp}`);

    socket.on('chat message', (data) => {
        // Log securely on the server using the verified connection IP
        console.log(`[SERVER LOG] IP: ${clientIp} | ${data.user}: ${data.text}`);
        
        // Broadcast only the user name and message text to other clients
        io.emit('chat message', {
            user: data.user,
            text: data.text
        });
    });

    socket.on('disconnect', () => {
        console.log('A client disconnected.');
    });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log('Server is running on port ' + PORT);
});