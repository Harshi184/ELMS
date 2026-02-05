function registerUser() {
  const name = document.getElementById("name").value.trim();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const role = document.getElementById("role").value;

  if (!name || !username || !password || !role) {
    alert("All fields are required");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users"));
  if (!Array.isArray(users)) users = [];

  // 🔒 Prevent duplicate usernames
  const exists = users.some(u => u.username === username);
  if (exists) {
    alert("Username already exists");
    return;
  }

  const newUser = {
    name: name,
    username: username,
    password: password,
    role: role
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful");
  location.href = "index.html"; // go to login
}
