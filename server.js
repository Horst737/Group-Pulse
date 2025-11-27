const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// State
let state = {
  readyCount: 0,
  readyUsers: new Set(),
  votes: {},
  mode: 'energy', // 'energy' or 'custom'
  customOptions: [],
  energyOptions: [
    { id: 'deeper', emoji: '🔥', label: 'Deeper' },
    { id: 'flow', emoji: '🌊', label: 'Flow' },
    { id: 'lighter', emoji: '☀️', label: 'Lighter' }
  ]
};

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'participant.html'));
});

app.get('/facilitator', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'facilitator.html'));
});

// Socket.io
io.on('connection', (socket) => {
  const visitorId = socket.id;
  
  // Send current state to new connection
  socket.emit('state', getPublicState());
  socket.emit('fullState', state); // For facilitator
  
  // Ready check
  socket.on('ready', () => {
    if (!state.readyUsers.has(visitorId)) {
      state.readyUsers.add(visitorId);
      state.readyCount = state.readyUsers.size;
      broadcastState();
    }
  });
  
  socket.on('unready', () => {
    if (state.readyUsers.has(visitorId)) {
      state.readyUsers.delete(visitorId);
      state.readyCount = state.readyUsers.size;
      broadcastState();
    }
  });
  
  // Vote
  socket.on('vote', (optionId) => {
    // Remove previous vote from this user
    for (let opt in state.votes) {
      state.votes[opt] = state.votes[opt].filter(id => id !== visitorId);
    }
    // Add new vote
    if (!state.votes[optionId]) {
      state.votes[optionId] = [];
    }
    state.votes[optionId].push(visitorId);
    broadcastState();
  });
  
  // Facilitator controls
  socket.on('resetReady', () => {
    state.readyUsers.clear();
    state.readyCount = 0;
    broadcastState();
  });
  
  socket.on('resetVotes', () => {
    state.votes = {};
    broadcastState();
  });
  
  socket.on('setMode', (mode) => {
    state.mode = mode;
    state.votes = {}; // Reset votes when changing mode
    broadcastState();
  });
  
  socket.on('setCustomOptions', (options) => {
    state.customOptions = options.map((label, i) => ({
      id: `custom_${i}`,
      emoji: '',
      label: label
    }));
    state.votes = {}; // Reset votes when changing options
    broadcastState();
  });
  
  socket.on('disconnect', () => {
    // Clean up ready status
    if (state.readyUsers.has(visitorId)) {
      state.readyUsers.delete(visitorId);
      state.readyCount = state.readyUsers.size;
      broadcastState();
    }
  });
});

function getPublicState() {
  const options = state.mode === 'energy' ? state.energyOptions : state.customOptions;
  const voteCounts = {};
  options.forEach(opt => {
    voteCounts[opt.id] = state.votes[opt.id]?.length || 0;
  });
  
  return {
    readyCount: state.readyCount,
    mode: state.mode,
    options: options,
    voteCounts: voteCounts
  };
}

function broadcastState() {
  io.emit('state', getPublicState());
  io.emit('fullState', state);
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Participant view: http://localhost:${PORT}/`);
  console.log(`Facilitator view: http://localhost:${PORT}/facilitator`);
});
