function loginUser() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    alert("Enter username and password");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users"));
  if (!Array.isArray(users)) {
    alert("No users registered yet");
    return;
  }

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    alert("Invalid username or password");
    return;
  }

  // 🔐 Save session
  localStorage.setItem("currentUser", JSON.stringify(user));

  // 🔀 Redirect based on role
  if (user.role === "employee") {
    location.href = "employee.html";
  } else if (user.role === "manager") {
    location.href = "manager.html";
  } else if (user.role === "admin") {
    location.href = "admin.html";
  }
}
