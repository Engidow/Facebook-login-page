// STEP 1: Select all important elements
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("login");
const forgotLink = document.getElementById("forgot-link");
const createBtn = document.getElementById("create-btn");

// This will store users in localStorage
const USERS_KEY = "fb_users";
const SESSION_KEY = "fb_session";

// Utility: get users from localStorage
function getUsers() {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
}

// Utility: save users back
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Utility: find a user
function findUser(email) {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
}

// Utility: show quick alert
function showMessage(message, type = "error") {
  alert(message); // For now use alert (later we can make nice div message)
}

// STEP 2: Handle login button
loginBtn.addEventListener("click", () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    showMessage("Please enter both email/phone and password.");
    return;
  }

  const user = findUser(email);
  if (!user) {
    showMessage("No account found. Please create one.");
    return;
  }

  if (user.password !== password) {
    showMessage("Incorrect password.");
    return;
  }

  // Save session
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email }));
  showMessage("Login successful!", "success");
});

// STEP 3: Handle "create new account" button
createBtn.addEventListener("click", () => {
  const email = prompt("Enter email/phone to register:");
  if (!email) return;

  const existingUser = findUser(email);
  if (existingUser) {
    showMessage("This account already exists. Please log in.");
    return;
  }

  const password = prompt("Enter a password (min 6 characters):");
  if (!password || password.length < 6) {
    showMessage("Password must be at least 6 characters.");
    return;
  }

  const users = getUsers();
  users.push({ email, password });
  saveUsers(users);

  showMessage("Account created successfully. You can now log in.", "success");
});

// STEP 4: Handle forgot password
forgotLink.addEventListener("click", (e) => {
  e.preventDefault();
  const email = prompt("Enter your email/phone:");
  if (!email) return;

  const user = findUser(email);
  if (!user) {
    showMessage("No account found with that email/phone.");
    return;
  }

  const newPassword = prompt("Enter new password:");
  if (!newPassword || newPassword.length < 6) {
    showMessage("Password must be at least 6 characters.");
    return;
  }

  // Update password
  const users = getUsers();
  const index = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
  users[index].password = newPassword;
  saveUsers(users);

  showMessage("Password reset successful! You can now log in with new password.");
});
