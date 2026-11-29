// js/analytics.js — Page 3: Analytics (charts made with Chart.js)

let subscriptions = [];

if (requireLogin()) {
  startPage();
}

function startPage() {
  renderNavbar("analytics");
  subscriptions = getSubscriptions();

  if (subscriptions.length === 0) {
    document.getElementById("emptyMessage").classList.remove("d-none");
    document.getElementById("charts").classList.add("d-none");
  } else {
    drawCategoryChart();
    drawSubscriptionChart();
  }
}

// Chart 1: doughnut — how much each category costs per month
function drawCategoryChart() {
  const totals = CATEGORIES.map((category) =>
    subscriptions
      .filter((sub) => sub.category === category)
      .reduce((sum, sub) => sum + monthlyCost(sub), 0)
  );

  new Chart(document.getElementById("categoryChart"), {
    type: "doughnut",
    data: {
      labels: CATEGORIES,
      datasets: [{ data: totals.map(Math.round) }]
    },
    options: { maintainAspectRatio: false }
  });
}

// Chart 2: bar — monthly cost of every subscription, red if it is a leak
function drawSubscriptionChart() {
  new Chart(document.getElementById("subscriptionChart"), {
    type: "bar",
    data: {
      labels: subscriptions.map((sub) => sub.name),
      datasets: [
        {
          label: "Monthly cost (₹)",
          data: subscriptions.map((sub) => Math.round(monthlyCost(sub))),
          backgroundColor: subscriptions.map((sub) => (isLeak(sub) ? "#dc3545" : "#198754"))
        }
      ]
    },
    options: {
      maintainAspectRatio: false,
      plugins: { legend: { display: false } }
    }
  });
}
