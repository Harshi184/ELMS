function register() {
  const users = getUsers();

  const user = {
    name: document.getElementById("name").value,
    username: document.getElementById("username").value,
    password: document.getElementById("password").value,
    role: document.getElementById("role").value
  };

  if (!user.name || !user.username || !user.password || !user.role) {
    alert("All fields required");
    return;
  }

  users.push(user);
  saveUsers(users);

  alert("Registered successfully");
  window.location.href = "index.html";
}

function login() {
  const users = getUsers();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    alert("Invalid credentials");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));

  if (user.role === "employee") location.href = "employee.html";
  if (user.role === "manager") location.href = "manager.html";
  if (user.role === "admin") location.href = "admin.html";
}
