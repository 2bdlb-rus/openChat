const express = require('express');
const cors = require('cors');
const events = require('events')
const PORT = 5000;

const emmiter = new events.EventEmitter();

const app = express()

app.use(cors());

app.get('get-massages', (reg, res) =>{
emmiter.once('newMessage', (message) =>{
    res.json(message)
    console.log('Helloworld!')
})
}) 
app.post('new-messages', ((reg, res) => {

    const massage = req.body;
    emmiter.emit('newMassage',message)
    res.status(200)
}))
app.listen(PORT, () => console.log(`server started on port ${PORT}`))