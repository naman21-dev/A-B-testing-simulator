// ---- Local Storage Data Management ----
const data = JSON.parse(localStorage.getItem("abTestData")) || {
  versionA: { shown: 0, clicks: 0 },
  versionB: { shown: 0, clicks: 0 },
};

// ---- Randomly assign version ----
const currentVersion = Math.random() < 0.5 ? "A" : "B";
const expDiv = document.getElementById("experiment");

// Update shown count
if (currentVersion === "A") data.versionA.shown++;
else data.versionB.shown++;
localStorage.setItem("abTestData", JSON.stringify(data));

// ---- Display the version ----
if (currentVersion === "A") {
  expDiv.innerHTML = `
    <h2>Version A - Classic Design</h2>
    <p>Experience a clean and minimal interface.</p>
    <button class="cta-btn" onclick="recordClick('A')">Start Free Trial</button>
  `;
} else {
  expDiv.innerHTML = `
    <h2>Version B - Modern Design</h2>
    <p>Enjoy a vibrant, engaging layout with visuals.</p>
    <button class="cta-btn" onclick="recordClick('B')">Join Now</button>
  `;
}

// ---- Record Conversion ----
function recordClick(version) {
  if (version === "A") data.versionA.clicks++;
  else data.versionB.clicks++;
  localStorage.setItem("abTestData", JSON.stringify(data));
  alert("🎉 Conversion recorded! Thank you for participating.");
  location.reload();
}

// ---- Dashboard Update ----
const statsDiv = document.getElementById("stats");
const totalA = data.versionA.shown;
const totalB = data.versionB.shown;
const convA = data.versionA.clicks;
const convB = data.versionB.clicks;
const rateA = totalA ? ((convA / totalA) * 100).toFixed(1) : 0;
const rateB = totalB ? ((convB / totalB) * 100).toFixed(1) : 0;

statsDiv.innerHTML = `
  Version A: ${convA}/${totalA} conversions (${rateA}%)<br>
  Version B: ${convB}/${totalB} conversions (${rateB}%)
`;

// ---- Chart Visualization ----
const ctx = document.getElementById("resultChart").getContext("2d");
new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Version A", "Version B"],
    datasets: [
      {
        label: "Conversions",
        data: [convA, convB],
        backgroundColor: ["#42a5f5", "#ef5350"],
      },
      {
        label: "Shown",
        data: [totalA, totalB],
        backgroundColor: ["#90caf9", "#ffcdd2"],
      },
    ],
  },
  options: {
    responsive: true,
    scales: { y: { beginAtZero: true } },
  },
});

// ---- Reset Function ----
function resetData() {
  localStorage.removeItem("abTestData");
  location.reload();
}
