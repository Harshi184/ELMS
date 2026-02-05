// ===== SESSION CHECK =====
const user = JSON.parse(localStorage.getItem("currentUser"));
if (!user) {
  location.href = "index.html";
}

// ===== AUTO LOAD USER =====
empName.innerText = user.name;
empId.innerText = "EMP-" + user.username;
pName.innerText = user.name;
pUser.innerText = user.username;

// ===== HIDE ALL SECTIONS =====
function hideAll() {
  profileSection.classList.add("hidden");
  employeeDetailsSection.classList.add("hidden");
  passwordSection.classList.add("hidden");
  leaveSection.classList.add("hidden");
}

// ===== MENU FUNCTIONS =====
function showProfile() {
  hideAll();
  profileSection.classList.remove("hidden");
}

function showEmployeeDetails() {
  hideAll();
  employeeDetailsSection.classList.remove("hidden");
}

function showPassword() {
  hideAll();
  passwordSection.classList.remove("hidden");
}

function showLeaves() {
  hideAll();
  leaveSection.classList.remove("hidden");
  loadLeaves();
}

// ===== CHANGE PASSWORD =====
function changePassword() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const u = users.find(x => x.username === user.username);

  if (!newPassword.value) {
    alert("Enter new password");
    return;
  }

  u.password = newPassword.value;
  localStorage.setItem("users", JSON.stringify(users));
  alert("Password updated successfully");
}

// ===== SAVE EMPLOYEE DETAILS =====
function saveEmployeeDetails() {
  const email = empEmail.value.trim();
  const dept = empDept.value.trim();
  const phone = empPhone.value.trim();

  if (!email || !dept || !phone) {
    alert("Fill all fields");
    return;
  }

  let employees = JSON.parse(localStorage.getItem("employees")) || [];

  const existing = employees.find(e => e.username === user.username);
  if (existing) {
    existing.email = email;
    existing.department = dept;
    existing.phone = phone;
  } else {
    employees.push({
      username: user.username,
      name: user.name,
      email,
      department: dept,
      phone
    });
  }

  localStorage.setItem("employees", JSON.stringify(employees));
  alert("Employee details saved");
}

// ===== APPLY LEAVE =====
function applyLeave() {
  if (!leaveType.value || !fromDate.value || !toDate.value) {
    alert("Fill all fields");
    return;
  }

  const leaves = JSON.parse(localStorage.getItem("leaves")) || [];

  leaves.push({
    id: Date.now(),
    username: user.username,
    name: user.name,
    type: leaveType.value,
    from: fromDate.value,
    to: toDate.value,
    reason: description.value,
    status: "Pending"
  });

  localStorage.setItem("leaves", JSON.stringify(leaves));
  alert("Leave applied successfully");
  loadLeaves();
}

// ===== LOAD MY LEAVES =====
function loadLeaves() {
  const leaves = JSON.parse(localStorage.getItem("leaves")) || [];
  myLeaves.innerHTML = "";

  const mine = leaves.filter(l => l.username === user.username);

  if (mine.length === 0) {
    myLeaves.innerHTML = "<li>No leave requests</li>";
    return;
  }

  mine.forEach(l => {
    myLeaves.innerHTML += `
      <li>${l.from} → ${l.to} | ${l.type} | <b>${l.status}</b></li>
    `;
  });
}

// ===== LOGOUT =====
function signOut() {
  localStorage.removeItem("currentUser");
  location.href = "index.html";
}

// ===== DEFAULT VIEW =====
showLeaves();
