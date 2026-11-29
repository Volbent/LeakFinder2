// js/login.js — Page 1: Login / Sign up

// Already logged in? Go straight to the main page.
if (getCurrentUser()) {
  window.location.href = "dashboard.html";
}

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const message = document.getElementById("message");

function showMessage(text) {
  message.textContent = text;
  message.classList.remove("d-none");
}

// Switch between the two forms
document.getElementById("showSignup").addEventListener("click", (e) => {
  e.preventDefault();
  loginForm.classList.add("d-none");
  signupForm.classList.remove("d-none");
  message.classList.add("d-none");
});

document.getElementById("showLogin").addEventListener("click", (e) => {
  e.preventDefault();
  signupForm.classList.add("d-none");
  loginForm.classList.remove("d-none");
  message.classList.add("d-none");
});

// Sign up: create a new user, then log them in
signupForm.addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page from reloading

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPassword").value;

  const users = getUsers();
  if (users.some((user) => user.email === email)) {
    showMessage("An account with this email already exists. Please login.");
    return;
  }

  const newUser = { name, email, password };
  users.push(newUser);
  saveUsers(users);

  setCurrentUser(newUser);
  window.location.href = "dashboard.html";
});

// Login: find a user with the same email and password
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;

  const user = getUsers().find((u) => u.email === email && u.password === password);
  if (!user) {
    showMessage("Wrong email or password.");
    return;
  }

  setCurrentUser(user);
  window.location.href = "dashboard.html";
});
