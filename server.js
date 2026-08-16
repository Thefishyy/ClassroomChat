const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {
    console.log('A new client tunnel opened on Render.');

    socket.on('chat message', (data) => {
        // 1. Log the message and the IP to your PRIVATE Render console only
        console.log(`[SERVER LOG] IP: ${data.ip} | ${data.user}: ${data.text}`);
        
        // 2. 🔐 SECURITY STEP: Erase the IP from the data package entirely!
        delete data.ip;
        
        // 3. Now it is completely safe to broadcast. Nobody else can see the IP.
        io.emit('chat message', data);
    });

    socket.on('disconnect', () => {
        console.log('A client tunnel closed.');
    });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log('Server is running on port ' + PORT);
});
