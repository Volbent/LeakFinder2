// js/dashboard.js — Page 2: Main page

let subscriptions = [];
let addModal;

// Only start the page if someone is logged in (otherwise requireLogin sends them to the login page)
if (requireLogin()) {
  startPage();
}

function startPage() {
  renderNavbar("dashboard");
  subscriptions = getSubscriptions();
  addModal = new bootstrap.Modal(document.getElementById("addModal"));

  // Fill the form's drop-downs from config.js
  fillSelect("subCategory", CATEGORIES);
  fillSelect("subStatus", STATUSES);
  fillSelect("subCycle", Object.keys(BILLING_CYCLES));

  showBanners();
  showPopularList();
  showSubscriptions();
}

// ---------- OTT banners ----------
function showBanners() {
  const html = OTT_PLATFORMS.map(
    (platform, index) => `
      <div class="banner" style="background:${platform.color}">
        <div class="banner-name">${platform.name}</div>
        <div class="small">${formatINR(platform.amount)} / ${platform.cycle}</div>
        <button class="btn btn-light btn-sm mt-3" onclick="addFromBanner(${index})">+ Add Subscription</button>
      </div>`
  );
  document.getElementById("banners").innerHTML = html.join("");
}

function addFromBanner(index) {
  const platform = OTT_PLATFORMS[index];
  openForm({ name: platform.name, category: "OTT", amount: platform.amount, cycle: platform.cycle });
}

// ---------- Popular subscriptions drop-down ----------
function showPopularList() {
  const options = POPULAR_SUBSCRIPTIONS.map(
    (sub, index) => `<option value="${index}">${sub.name} — ${formatINR(sub.amount)} / ${sub.cycle}</option>`
  );
  document.getElementById("popularList").innerHTML = options.join("");
}

document.getElementById("addPopularButton").addEventListener("click", () => {
  const index = document.getElementById("popularList").value;
  openForm(POPULAR_SUBSCRIPTIONS[index]);
});

// ---------- Add Subscription form ----------
document.getElementById("addButton").addEventListener("click", () => openForm({}));

// Opens the form. "preset" fills in values when adding from a banner or the drop-down.
function openForm(preset) {
  document.getElementById("addForm").reset();
  document.getElementById("subName").value = preset.name || "";
  document.getElementById("subCategory").value = preset.category || CATEGORIES[0];
  document.getElementById("subAmount").value = preset.amount || "";
  document.getElementById("subCycle").value = preset.cycle || "Monthly";
  addModal.show();
}

document.getElementById("addForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const newSubscription = {
    id: Date.now(), // simple unique id
    name: document.getElementById("subName").value.trim(),
    category: document.getElementById("subCategory").value,
    amount: Number(document.getElementById("subAmount").value),
    cycle: document.getElementById("subCycle").value,
    renewalDate: document.getElementById("subDate").value,
    status: document.getElementById("subStatus").value
  };

  subscriptions.push(newSubscription);
  saveSubscriptions(subscriptions);
  addModal.hide();
  showSubscriptions();
});

// ---------- Delete ----------
function deleteSubscription(id) {
  if (!confirm("Delete this subscription?")) return;
  subscriptions = subscriptions.filter((sub) => sub.id !== id);
  saveSubscriptions(subscriptions);
  showSubscriptions();
}

// ---------- Load demo data from the JSON file ----------
document.getElementById("demoButton").addEventListener("click", () => {
  fetch("sample-data.json")
    .then((response) => response.json())
    .then((data) => {
      subscriptions = data;
      saveSubscriptions(subscriptions);
      showSubscriptions();
    })
    .catch(() => alert("Could not load sample-data.json. Open the site using Live Server or the deployed link."));
});

// ---------- Summary cards + table ----------
function showSubscriptions() {
  let total = 0;
  let leak = 0;
  subscriptions.forEach((sub) => {
    total += monthlyCost(sub);
    if (isLeak(sub)) leak += monthlyCost(sub);
  });

  document.getElementById("totalSpend").textContent = formatINR(total);
  document.getElementById("leakSpend").textContent = formatINR(leak);
  document.getElementById("yearlySavings").textContent = formatINR(leak * 12);

  const rows = subscriptions.map(
    (sub) => `
      <tr class="${isLeak(sub) ? "table-warning" : ""}">
        <td class="fw-semibold">${escapeHtml(sub.name)}</td>
        <td>${sub.category}</td>
        <td>${formatINR(sub.amount)} / ${sub.cycle}</td>
        <td>${sub.renewalDate}</td>
        <td><span class="badge ${isLeak(sub) ? "bg-danger" : "bg-success"}">${sub.status}</span></td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-danger" onclick="deleteSubscription(${sub.id})">Delete</button>
        </td>
      </tr>`
  );
  document.getElementById("tableBody").innerHTML = rows.join("");
  document.getElementById("emptyMessage").classList.toggle("d-none", subscriptions.length > 0);
}
