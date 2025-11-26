const API_URL = "http://localhost:5000/api/reservations";

const form = document.getElementById("reservationForm");
const tableBody = document.querySelector("#reservationsTable tbody");

async function loadReservations() {
  const res = await fetch(API_URL);
  const data = await res.json();
  tableBody.innerHTML = "";
  data.forEach(r => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${r.name}</td>
      <td>${r.phone}</td>
      <td>${r.date}</td>
      <td>${r.time}</td>
      <td>${r.people}</td>
      <td><button class="delete" onclick="deleteReservation(${r.id})">X</button></td>
    `;
    tableBody.appendChild(tr);
  });
}

async function deleteReservation(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadReservations();
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const newRes = {
    name: form.name.value,
    phone: form.phone.value,
    date: form.date.value,
    time: form.time.value,
    people: form.people.value
  };
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newRes)
  });
  form.reset();
  loadReservations();
});

loadReservations();
