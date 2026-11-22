/**
 * AlumnusHub - Universal Multi-Port Local Server
 * Listens on Port 3000, 8000, and 80 (if free), supporting both IPv4 (127.0.0.1) and IPv6 (::)
 */

const express = require('express');
const http = require('http');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(express.json());

// Public files root
const publicPath = path.join(__dirname, '..');

// Serve static files at root and at /alumnushub
app.use(express.static(publicPath));
app.use('/alumnushub', express.static(publicPath));

// In-memory / JSON persistence for server API
const dbFilePath = path.join(__dirname, 'server_db.json');

function readDb() {
  if (!fs.existsSync(dbFilePath)) {
    const seed = {
      events: [
        { id: "evt_1", title: "Tech Talk: Cracking Tier-1 Tech Interviews", date: "2026-12-05", speaker: "Aman Verma (Google)" },
        { id: "evt_2", title: "Hands-on Workshop: AWS Microservices", date: "2026-12-12", speaker: "Rohit Srivastava (Amazon)" }
      ],
      donations: [
        { id: "TXN-1", donor: "Rajesh K. Gupta", amount: 50000, purpose: "Computer Lab Infrastructure" }
      ]
    };
    fs.writeFileSync(dbFilePath, JSON.stringify(seed, null, 2));
    return seed;
  }
  return JSON.parse(fs.readFileSync(dbFilePath, 'utf8'));
}

function writeDb(data) {
  fs.writeFileSync(dbFilePath, JSON.stringify(data, null, 2));
}

// REST API Endpoints
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', project: 'AlumnusHub', timestamp: new Date().toISOString() });
});

app.get('/api/events', (req, res) => {
  res.json(readDb().events);
});

app.get('/api/donations', (req, res) => {
  res.json(readDb().donations);
});

app.post('/api/donations', (req, res) => {
  const db = readDb();
  const newDonation = {
    id: "TXN-" + Date.now(),
    donor: req.body.donor || "Anonymous Alumnus",
    amount: req.body.amount || 1000,
    purpose: req.body.purpose || "General Welfare",
    timestamp: new Date().toISOString()
  };
  db.donations.unshift(newDonation);
  writeDb(db);
  res.status(201).json({ success: true, donation: newDonation });
});

// Fallback to index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

// Helper to bind server on a port across both IPv4 and IPv6
function startListener(port, label) {
  const server = http.createServer(app);
  server.listen(port, '0.0.0.0', () => {
    console.log(`  ✓ ${label}: http://localhost:${port} (or http://127.0.0.1:${port})`);
  });
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`  ℹ Port ${port} is already in use (skipping ${label})`);
    } else {
      console.warn(`  ! Port ${port} notice: ${err.message}`);
    }
  });
}

console.log('===============================================================');
console.log('  🎓 ALUMNUSHUB - LOCALHOST SERVER ACTIVE');
console.log('===============================================================');
console.log('  Available Access URLs:');

// Listen on primary port 3000
startListener(3000, 'Primary Port 3000');

// Also listen on port 8000
startListener(8000, 'Alternative Port 8000');

// Also listen on default HTTP port 80 if available
startListener(80, 'Default HTTP Port 80');

console.log('===============================================================');
console.log('  Keep this window open while testing your website.');
console.log('===============================================================');
