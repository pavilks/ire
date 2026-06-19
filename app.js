let map;
let tempLat = null;
let tempLng = null;

let listings = [
  { id: 1, title: "Dzīvoklis centrs", price: 45, lat: 56.9496, lng: 24.1052 },
  { id: 2, title: "Studija Vecrīga", price: 60, lat: 56.9550, lng: 24.1200 }
];

let markers = [];

function initMap() {

  map = L.map('map').setView([56.9496, 24.1052], 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
  }).addTo(map);

  render();

  map.on('click', function(e) {
    tempLat = e.latlng.lat;
    tempLng = e.latlng.lng;
    alert("Vieta izvēlēta!");
  });
}

function render() {

  document.getElementById("list").innerHTML = "";

  markers.forEach(m => map.removeLayer(m));
  markers = [];

  listings.forEach(item => {

    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <div>${item.title}</div>
      <div class="price">€${item.price}</div>
    `;

    div.onclick = () => {
      map.setView([item.lat, item.lng], 15);
    };

    document.getElementById("list").appendChild(div);

    const icon = L.divIcon({
      className: "",
      html: `<div style="
        background:black;
        color:white;
        padding:6px 10px;
        border-radius:20px;
        font-weight:bold;
      ">€${item.price}</div>`
    });

    const marker = L.marker([item.lat, item.lng], { icon }).addTo(map);

    marker.bindPopup(`<b>${item.title}</b><br>€${item.price}`);

    markers.push(marker);
  });
}

function addListing() {

  const title = document.getElementById("title").value;
  const price = document.getElementById("price").value;

  if (!title || !price) {
    alert("Aizpildi laukus!");
    return;
  }

  if (!tempLat || !tempLng) {
    alert("Klikšķini kartē!");
    return;
  }

  listings.push({
    id: Date.now(),
    title,
    price,
    lat: tempLat,
    lng: tempLng
  });

  document.getElementById("title").value = "";
  document.getElementById("price").value = "";

  render();
}

initMap();
