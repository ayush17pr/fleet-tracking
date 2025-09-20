const socket = io();
let map;
let markers = {};

function initMap() {
    map = new google.maps.Map(document.getElementById('map'), {
        center: { lat: 20, lng: 77 },
        zoom: 5
    });
}

// Listen for real-time vehicle updates
socket.on('vehicleUpdate', vehicle => {
    const { name, lat, lng } = vehicle;
    const position = { lat, lng };
    if(markers[name]){
        markers[name].setPosition(position);
    } else {
        markers[name] = new google.maps.Marker({
            position,
            map,
            title: name
        });
    }
});

window.onload = initMap;
