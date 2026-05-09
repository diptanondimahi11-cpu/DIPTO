document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // 1. Get Values
    const guest = document.getElementById('guestName').value;
    const room = document.getElementById('roomType').value;
    const pricePerNight = document.getElementById('roomType').selectedOptions[0].dataset.price;
    const checkIn = new Date(document.getElementById('checkIn').value);
    const checkOut = new Date(document.getElementById('checkOut').value);

    // 2. Calculate Stay Duration
    const timeDiff = checkOut - checkIn;
    const nights = timeDiff / (1000 * 60 * 60 * 24);

    if (nights <= 0) {
        alert("Check-out must be after check-in date!");
        return;
    }

    const totalCost = nights * pricePerNight;

    // 3. Create Table Row
    const tableBody = document.getElementById('bookingLog');
    const row = document.createElement('tr');

    row.innerHTML = `
        <td><strong>${guest}</strong></td>
        <td>${room}</td>
        <td>${nights}</td>
        <td>$${totalCost}</td>
        <td><button class="delete-btn" onclick="this.parentElement.parentElement.remove()">Cancel</button></td>
    `;

    // 4. Add to UI & Reset Form
    tableBody.appendChild(row);
    this.reset();
});