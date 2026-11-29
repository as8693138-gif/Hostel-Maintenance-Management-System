let complaints=[];
function saveComplaints(){
    console.log("Complaint saved");
    }
    function safeText(value){
        return String(value);
    }
    document.getElementById("complaintForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let student = document.getElementById("studentName").value.trim();
    let room = document.getElementById("roomNumber").value.trim();
    let category = document.getElementById("category").value;
    let description = document.getElementById("description").value.trim();
    let urgency = document.getElementById("urgency").value;

    let complaint = {
        id: complaints.length+1,
        student: student,
        room: room,
        category: category,
        description: description,
        urgency: urgency,
        status: "Registered"
    };
    complaints.push(complaint);

    saveComplaints();

    document.getElementById("message").textContent =
        "Complaint submitted successfully!";

    document.getElementById("complaintForm").reset();

    displayComplaints();
    updateDashboard();
});

// Display Complaints
function displayComplaints() {
  let list = document.getElementById("complaintList"); // <-- change to your real id
  let statuses = ["Registered", "Assigned", "In Progress", "Resolved"];

  let searchBox = document.getElementById("search");
  let searchText = "";
  if (searchBox) {
    searchText = searchBox.value.toLowerCase();
  }

  let html = "";

  for (let i = 0; i < complaints.length; i++) {
    let c = complaints[i];

    let allText = (c.id + " " + c.student + " " + c.room + " " + c.category + " " + c.description).toLowerCase();
    if (allText.indexOf(searchText) === -1) {
      continue;
    }

    let currentIndex = statuses.indexOf(c.status);

    let pipeline = "";
    for (let j = 0; j < statuses.length; j++) {
      let activeClass = "";
      if (j <= currentIndex) {
        activeClass = "active";
      }
      pipeline = pipeline + '<span class="' + activeClass + '">' + statuses[j] + '</span>';
    }

    let urgencyClass = c.urgency.toLowerCase();
    let statusClass = c.status.toLowerCase().replace(" ", "-");

    let disabledText = "";
    if (c.status === "Resolved") {
      disabledText = "disabled";
    }

    html = html + '<div class="complaint-card">';
    html = html + '<h3>Complaint #' + c.id + '</h3>';
    html = html + '<p><b>Student:</b> ' + safeText(c.student) + '</p>';
    html = html + '<p><b>Room:</b> ' + safeText(c.room) + '</p>';
    html = html + '<p><b>Category:</b> ' + safeText(c.category) + '</p>';
    html = html + '<p><b>Issue:</b> ' + safeText(c.description) + '</p>';
    html = html + '<p><b>Urgency:</b> <span class="badge ' + urgencyClass + '">' + safeText(c.urgency) + '</span></p>';
    html = html + '<p><b>Status:</b> <span class="badge ' + statusClass + '">' + safeText(c.status) + '</span></p>';
    html = html + pipeline;
    html = html + '<button class="status-btn" onclick="updateStatus(' + c.id + ')" ' + disabledText + '>Update Status</button>';
    html = html + '</div>';
  }

  list.innerHTML = html;
}
  

   
// Update Ticket Status
function updateStatus(id) {
  let complaint = null;
  for (let i = 0; i < complaints.length; i++) {
    if (complaints[i].id === id) {
      complaint = complaints[i];
    }
  }

  // stop if nothing was found
  if (complaint === null) {
    return;
  }
    let statuses = [
        "Registered",
        "Assigned",
        "In Progress",
        "Resolved"
    ];

    let index = statuses.indexOf(complaint.status);

    if (index < statuses.length - 1) {
        complaint.status = statuses[index + 1];
    }

    saveComplaints();

    displayComplaints();
    updateDashboard();
}
// Search Complaints
document.getElementById("search").addEventListener("input", displayComplaints);

// Dashboard Statistics
function updateDashboard() {

  let pendingCount = 0;
  let resolvedCount = 0;

  // go through each complaint and count it
  for (let i = 0; i < complaints.length; i++) {
    if (complaints[i].status === "Resolved") {
      resolvedCount = resolvedCount + 1;
    } else {
      pendingCount = pendingCount + 1;
    }
  }

  // show the numbers on the page
  document.getElementById("total").textContent = complaints.length;
  document.getElementById("pending").textContent = pendingCount;
  document.getElementById("resolved").textContent = resolvedCount;
}

// Load data when website opens
displayComplaints();
updateDashboard();