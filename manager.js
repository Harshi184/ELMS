// SESSION CHECK
const user = JSON.parse(localStorage.getItem("currentUser"));
if (!user || user.role !== "manager") {
  alert("Unauthorized access");
  location.href = "index.html";
}

// LOAD MANAGER INFO
mgrName.innerText = user.name;
mgrId.innerText = "MGR-" + user.username;

// SECTION TOGGLE
function showLeaveSection() {
  leaveSection.classList.remove("hidden");
  employeeListSection.classList.add("hidden");
  setActive(0);
  loadLeaves();
}

function showEmployeeList() {
  leaveSection.classList.add("hidden");
  employeeListSection.classList.remove("hidden");
  setActive(1);
  loadEmployees();
}

function setActive(i) {
  document.querySelectorAll(".menu li").forEach(li => li.classList.remove("active"));
  document.querySelectorAll(".menu li")[i].classList.add("active");
}

// LOAD LEAVES
function loadLeaves() {
  const leaves = JSON.parse(localStorage.getItem("leaves")) || [];
  leaveTable.innerHTML = "";

  if (leaves.length === 0) {
    leaveTable.innerHTML = `<tr><td colspan="6">No leave requests</td></tr>`;
    return;
  }

  leaves.forEach(l => {
    leaveTable.innerHTML += `
      <tr>
        <td>${l.name}</td>
        <td>${l.type}</td>
        <td>${l.from} → ${l.to}</td>
        <td>${l.reason || "-"}</td>
        <td>${l.status}</td>
        <td>
          <button class="action approve" onclick="updateStatus(${l.id}, 'Approved')">Approve</button>
          <button class="action reject" onclick="updateStatus(${l.id}, 'Rejected')">Reject</button>
        </td>
      </tr>
    `;
  });
}

// UPDATE STATUS
function updateStatus(id, status) {
  const leaves = JSON.parse(localStorage.getItem("leaves")) || [];
  const leave = leaves.find(l => l.id === id);

  if (leave) {
    leave.status = status;
    localStorage.setItem("leaves", JSON.stringify(leaves));
    loadLeaves();
  }
}

// LOAD EMPLOYEES
function loadEmployees() {
  const employees = JSON.parse(localStorage.getItem("employees")) || [];
  employeeTable.innerHTML = "";

  if (employees.length === 0) {
    employeeTable.innerHTML = `<tr><td colspan="5">No employee data found</td></tr>`;
    return;
  }

  employees.forEach(e => {
    employeeTable.innerHTML += `
      <tr>
        <td>${e.name}</td>
        <td>${e.username}</td>
        <td>${e.email}</td>
        <td>${e.department}</td>
        <td>${e.phone}</td>
      </tr>
    `;
  });
}

// LOGOUT
function logout() {
  localStorage.removeItem("currentUser");
  location.href = "index.html";
}

// DEFAULT
showLeaveSection();
