import fetch from 'node-fetch';

// Vehicles with initial positions
const vehicles = [
  { name: 'Truck 1', lat: 19.0760, lng: 72.8777, status: 'OnRoute', type: 'Truck', speed: 50 },
  { name: 'Truck 2', lat: 28.7041, lng: 77.1025, status: 'OnRoute', type: 'Truck', speed: 60 },
  { name: 'Ambulance', lat: 12.9716, lng: 77.5946, status: 'OnRoute', type: 'Ambulance', speed: 70 }
];

// Random small change in coordinates
function randomOffset() {
  return (Math.random() - 0.5) / 100;
}

// Randomly change status
function randomStatus() {
  const statuses = ['OnRoute', 'Delayed', 'Emergency'];
  return statuses[Math.floor(Math.random() * statuses.length)];
}

// Randomly change speed
function randomSpeed(currentSpeed) {
  let change = (Math.random() - 0.5) * 10; // +/- 5 km/h
  let newSpeed = currentSpeed + change;
  if (newSpeed < 0) newSpeed = 0;
  return newSpeed;
}

// Send vehicle data to server
async function sendData(vehicle) {
  try {
    const response = await fetch('http://127.0.0.1:3000/vehicle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(vehicle)
    });
    const data = await response.json();
    console.log(`✅ Updated ${vehicle.name}`, data);
  } catch (err) {
    console.error(`❌ Error updating ${vehicle.name}:`, err.message);
  }
}

// Update vehicles every 5 seconds
setInterval(() => {
  vehicles.forEach(v => {
    v.lat += randomOffset();
    v.lng += randomOffset();
    v.status = randomStatus();
    v.speed = randomSpeed(v.speed);
    sendData(v);
  });
}, 5000);
