const API = "http://13.232.113.23:3000/api";

document.getElementById("bookingForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    from_city: document.getElementById("from").value,
    to_city: document.getElementById("to").value,
    seats: document.getElementById("seats").value
  };

  await fetch(`${API}/book`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  loadBookings();
});

async function loadBookings() {
  const res = await fetch(`${API}/bookings`);
  const data = await res.json();

  const list = document.getElementById("bookingList");
  list.innerHTML = "";

  data.forEach(b => {
    const li = document.createElement("li");
    li.textContent = `${b.name} | ${b.from_city} → ${b.to_city} (${b.seats})`;
    list.appendChild(li);
  });
}

loadBookings();