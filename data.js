if (!localStorage.getItem("users")) {
  localStorage.setItem("users", JSON.stringify([]));
}

if (!localStorage.getItem("leaves")) {
  localStorage.setItem("leaves", JSON.stringify([]));
}

function getUsers() {
  return JSON.parse(localStorage.getItem("users"));
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function getLeaves() {
  return JSON.parse(localStorage.getItem("leaves"));
}

function saveLeaves(leaves) {
  localStorage.setItem("leaves", JSON.stringify(leaves));
}
