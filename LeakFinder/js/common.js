// js/common.js
// Helpers shared by all three pages: saving data, login session, calculations and the navbar.

// ---------- localStorage helpers ----------
function readData(key, defaultValue) {
  const text = localStorage.getItem(key);
  return text ? JSON.parse(text) : defaultValue;
}

function writeData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ---------- Users & login session ----------
// NOTE: demo only. Users are kept in the browser. A real app would check passwords on a server.
function getUsers() {
  return readData("lf_users", []);
}

function saveUsers(users) {
  writeData("lf_users", users);
}

function getCurrentUser() {
  return readData("lf_current_user", null);
}

function setCurrentUser(user) {
  writeData("lf_current_user", { name: user.name, email: user.email });
}

function logout() {
  localStorage.removeItem("lf_current_user");
  window.location.href = "index.html";
}

// Call at the top of pages that need login. Sends the visitor to the login page if not logged in.
function requireLogin() {
  const user = getCurrentUser();
  if (!user) window.location.href = "index.html";
  return user;
}

// ---------- Subscriptions (each user has their own list) ----------
function getSubscriptions() {
  return readData("lf_subs_" + getCurrentUser().email, []);
}

function saveSubscriptions(list) {
  writeData("lf_subs_" + getCurrentUser().email, list);
}

// ---------- Calculations ----------
function monthlyCost(sub) {
  return sub.amount / BILLING_CYCLES[sub.cycle];
}

function isLeak(sub) {
  return sub.status !== "Active";
}

function formatINR(amount) {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}

// Stops text typed by the user from being treated as HTML
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ---------- Navbar (same on dashboard and analytics) ----------
function renderNavbar(activePage) {
  const user = getCurrentUser();
  const link = (page, label) =>
    `<a class="nav-link ${page === activePage ? "active" : ""}" href="${page}.html">${label}</a>`;

  document.getElementById("navbar").innerHTML = `
    <div class="container">
      <a class="navbar-brand fw-bold" href="dashboard.html"><span class="logo">LF</span> LeakFinder</a>
      <div class="navbar-nav flex-row gap-3 me-auto">
        ${link("dashboard", "Dashboard")}
        ${link("analytics", "Analytics")}
      </div>
      <span class="text-light small me-3 d-none d-sm-inline">Hi, ${escapeHtml(user.name)}</span>
      <button class="btn btn-sm btn-outline-light" onclick="logout()">Logout</button>
    </div>`;
}

// Fills a <select> with options from a list
function fillSelect(selectId, options) {
  document.getElementById(selectId).innerHTML = options
    .map((option) => `<option value="${option}">${option}</option>`)
    .join("");
}
