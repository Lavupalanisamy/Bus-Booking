// Calculate fare and show summary
function calculateFare() {
  const name = document.getElementById('name').value.trim();
  const routeSelect = document.getElementById('route');
  const tickets = +document.getElementById('tickets').value;
  const summary = document.getElementById('summary');

  if (!name || tickets <= 0 || isNaN(tickets)) {
    alert("Please enter your name and valid ticket quantity!");
    return;
  }

  const routeName = routeSelect.options[routeSelect.selectedIndex].text.split(' - ')[0];
  const price = +routeSelect.value;
  const total = price * tickets;

  summary.innerHTML = `
    <h3>Booking Summary</h3>
    <p>👤 Passenger: <b>${name}</b></p>
    <p>🚌 Route: <b>${routeName}</b></p>
    <p>🎫 Tickets: <b>${tickets}</b></p>
    <p>💰 Total Fare: <b>₹${total}</b></p>
  `;
}

// Save booking in Local Storage
function saveBooking() {
  const name = document.getElementById('name').value.trim();
  const routeSelect = document.getElementById('route');
  const tickets = +document.getElementById('tickets').value;

  if (!name || tickets <= 0 || isNaN(tickets)) {
    alert("Please enter valid booking details!");
    return;
  }

  const routeName = routeSelect.options[routeSelect.selectedIndex].text.split(' - ')[0];
  const price = +routeSelect.value;
  const total = price * tickets;

  let bookings = JSON.parse(localStorage.getItem('busBookings')) || [];
  bookings.push({ name, route: routeName, tickets, total });
  localStorage.setItem('busBookings', JSON.stringify(bookings));

  displayBookings();
}

// Display all bookings in table
function displayBookings() {
  const tableBody = document.querySelector("#bookingTable tbody");
  const bookings = JSON.parse(localStorage.getItem('busBookings')) || [];

  tableBody.innerHTML = "";
  bookings.forEach((b) => {
    const row = `
      <tr>
        <td>${b.name}</td>
        <td>${b.route}</td>
        <td>${b.tickets}</td>
        <td>₹${b.total}</td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// Print ticket
function printTicket() {
  window.print();
}

// Load bookings on page load
window.onload = displayBookings;