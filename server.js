// server.js
const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

const uploadDir = path.join(__dirname, 'upload');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, file.originalname),
});
const upload = multer({ storage });

app.use(express.static('public'));
app.use('/upload', express.static('upload'));

app.post('/upload', upload.single('file'), (req, res) => {
  res.json({ success: true, filename: req.file.originalname });
});

app.get('/files', (req, res) => {
  fs.readdir(uploadDir, (err, files) => {
    if (err) return res.status(500).send('Error reading files');
    res.json(files);
  });
});

io.on('connection', socket => {
  console.log('A user connected');

  socket.on('userMessage', msg => {
    socket.emit('botMessage', `Bot received: "${msg}"`);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
