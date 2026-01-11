const app = require('express')()
const server = require('http').createServer(app)
const io = require('socket.io')(server, {cors: {origin: 'http://localhost:5173'}})

const PORT = 3001

io.on('connection', socket => {
    console.log('User has connected: ', socket.id);

    socket.on('disconnect', reason => {
        console.log('User disconnected ', socket.id);
    })

    socket.on('setUsername', username => {
        socket.data.username = username
    })

    socket.on('message', text => {
        io.emit('receiveMessage', {
            text,
            authorId: socket.id,
            author: socket.data.username
        })
    })
})

server.listen(PORT, () => console.log('server running...'))