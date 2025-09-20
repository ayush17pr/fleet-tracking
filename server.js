import express from 'express';
import { Server } from 'socket.io';
import http from 'http';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.static('public'));

// In-memory storage for vehicles
const vehicles = [];

// Add/update vehicle
app.post('/vehicle', (req, res) => {
  const { name, lat, lng, status, type } = req.body;
  let vehicle = vehicles.find(v => v.name === name);

  if (vehicle) {
    vehicle.lat = lat;
    vehicle.lng = lng;
    vehicle.status = status;
    vehicle.type = type;
  } else {
    vehicle = { name, lat, lng, status, type };
    vehicles.push(vehicle);
  }

  io.emit('vehicleUpdate', vehicle);
  res.json(vehicle);
});

// Get all vehicles
app.get('/vehicles', (req, res) => {
  res.json(vehicles);
});

// Start server
server.listen(3000, '127.0.0.1', () => {
  console.log('🚀 Server running on http://127.0.0.1:3000');
});
