// Show current user name if present
const currentUser = localStorage.getItem("currentUser");
if (currentUser) {
  const welcome = document.getElementById("welcome");
  if (welcome) welcome.textContent = "Welcome, " + currentUser + "!";
}

// ----------- Chart (Chart.js) -----------
if (document.getElementById("myChart")) {
  const ctx = document.getElementById("myChart").getContext("2d");

  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Critical Analysis", "Contemporary World", "PATHFIT", "RSS 3"],
      datasets: [{
        label: "Grades",
        data: [2.75, 1.25, 1.00, 1.00],
        borderColor: "#4a7cff",
        backgroundColor: "rgba(74,124,255,0.08)",
        tension: 0.3,
        pointRadius: 5,
        fill: true
      }]
    },
    options: {
      scales: {
        y: { beginAtZero: false, suggestedMin: 0, suggestedMax: 5 }
      },
      plugins: { legend: { display: false } },
      responsive: true,
      maintainAspectRatio: false
    }
  });
}

document.getElementById("map-btn").addEventListener("click", function () {
    window.location.href = "leaflet.html";
});



