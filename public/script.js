const socket = io();

const chatBox = document.getElementById('chat-box');

socket.on('botMessage', msg => {
  appendMessage('Bot', msg, 'bot');
});

function sendMessage() {
  const input = document.getElementById('user-input');
  const message = input.value;
  if (message.trim() === '') return;

  appendMessage('You', message, 'user');
  socket.emit('userMessage', message);
  input.value = '';
}

function appendMessage(sender, text, className) {
  const div = document.createElement('div');
  div.classList.add(className);
  div.innerText = `${sender}: ${text}`;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function toggleFeatures() {
  const panel = document.getElementById('features');
  panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
}

function uploadFile() {
  const fileInput = document.getElementById('fileInput');
  const file = fileInput.files[0];
  if (!file) return alert('Please select a file.');

  const formData = new FormData();
  formData.append('file', file);

  fetch('/upload', {
    method: 'POST',
    body: formData
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      alert('Upload successful!');
      fileInput.value = '';
    }
  });
}

function fetchFiles() {
  fetch('/files')
    .then(res => res.json())
    .then(files => {
      const list = document.getElementById('fileList');
      list.innerHTML = '';
      files.forEach(file => {
        const li = document.createElement('li');
        li.innerHTML = `${file} <a href="/upload/${file}" download>Download</a>`;
        list.appendChild(li);
      });
    });
}
