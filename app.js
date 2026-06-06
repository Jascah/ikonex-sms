const API = "http://localhost:5000/api";

window.onload = function () {
  loadStudents();
  loadSubjects();
  loadScores();
  loadResults();

  loadStudentDropdown();
  loadSubjectDropdown();
  loadStreamDropdown();
};

//
// =========================
// STUDENTS
// =========================
//

function addStudent() {
  fetch(`${API}/students/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      admission_no: document.getElementById("admission_no").value,
      first_name: document.getElementById("first_name").value,
      last_name: document.getElementById("last_name").value,
      gender: document.getElementById("gender").value,
      class_stream_id: document.getElementById("class_stream_id").value
    })
  })
    .then(res => res.json())
    .then(() => {
      alert("Student added");
      loadStudents();
    });
}

function loadStudents() {
  fetch(`${API}/students`)
    .then(res => res.json())
    .then(data => {

      let rows = "";

      data.forEach(s => {
        rows += `
          <tr>
            <td>${s.id}</td>
            <td>${s.first_name} ${s.last_name}</td>
            <td>${s.gender}</td>
            <td>${s.class_name || ""}</td>
            <td>
              <button onclick="editStudent(${s.id})">Edit</button>
              <button onclick="deleteStudent(${s.id})">Delete</button>
            </td>
          </tr>
        `;
      });

      document.getElementById("studentsTable").innerHTML = rows;
    });
}

function deleteStudent(id) {
  fetch(`${API}/students/delete/${id}`, {
    method: "DELETE"
  })
    .then(() => {
      alert("Deleted");
      loadStudents();
    });
}

function editStudent(id) {
  let first_name = prompt("New First Name:");
  let last_name = prompt("New Last Name:");

  fetch(`${API}/students/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ first_name, last_name })
  })
    .then(() => {
      alert("Updated");
      loadStudents();
    });
}

//
// =========================
// SUBJECTS
// =========================
//

function addSubject() {
  fetch(`${API}/subjects/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: document.getElementById("subject_name").value
    })
  })
    .then(() => {
      alert("Subject added");
      loadSubjects();
    });
}

function loadSubjects() {
  fetch(`${API}/subjects`)
    .then(res => res.json())
    .then(data => {

      let rows = "";

      data.forEach(s => {
        rows += `<tr><td>${s.id}</td><td>${s.name}</td></tr>`;
      });

      document.getElementById("subjectsTable").innerHTML = rows;
    });
}

//
// =========================
// SCORES
// =========================
//

function addScore() {
  fetch(`${API}/scores/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      student_id: document.getElementById("student_id").value,
      subject_id: document.getElementById("subject_id").value,
      exam_score: document.getElementById("exam_score").value,
      cat_score: document.getElementById("cat_score").value
    })
  })
    .then(() => {
      alert("Score added");
      loadScores();
    });
}

function loadScores() {
  fetch(`${API}/scores`)
    .then(res => res.json())
    .then(data => {

      let rows = "";

      data.forEach(s => {
        rows += `
          <tr>
            <td>${s.first_name} ${s.last_name}</td>
            <td>${s.subject}</td>
            <td>${s.total}</td>
          </tr>
        `;
      });

      document.getElementById("scoresTable").innerHTML = rows;
    });
}

//
// =========================
// RESULTS
// =========================
//

function loadResults() {
  fetch(`${API}/results`)
    .then(res => res.json())
    .then(data => {

      let rows = "";

      data.forEach(r => {
        rows += `
          <tr>
            <td>${r.first_name} ${r.last_name}</td>
            <td>${r.total_marks}</td>
            <td>${r.average}</td>
            <td>${r.grade}</td>
            <td>${r.position}</td>
          </tr>
        `;
      });

      document.getElementById("resultsTable").innerHTML = rows;
    });
}

//
// =========================
// DROPDOWNS (IMPORTANT)
// =========================
//

function loadStudentDropdown() {
  fetch(`${API}/students`)
    .then(res => res.json())
    .then(data => {

      let options = `<option value="">Select Student</option>`;

      data.forEach(s => {
        options += `<option value="${s.id}">
          ${s.first_name} ${s.last_name}
        </option>`;
      });

      document.getElementById("student_id").innerHTML = options;
    });
}

function loadSubjectDropdown() {
  fetch(`${API}/subjects`)
    .then(res => res.json())
    .then(data => {

      let options = `<option value="">Select Subject</option>`;

      data.forEach(s => {
        options += `<option value="${s.id}">${s.name}</option>`;
      });

      document.getElementById("subject_id").innerHTML = options;
    });
}

function loadStreamDropdown() {
  fetch(`${API}/class-streams`)
    .then(res => res.json())
    .then(data => {

      let options = `<option value="">Select Class</option>`;

      data.forEach(s => {
        options += `<option value="${s.id}">${s.name}</option>`;
      });

      document.getElementById("class_stream_id").innerHTML = options;
    });
}


// PDF


function downloadClassPDF() {
  window.open(`${API}/results/pdf`, "_blank");
}
const API = "http://localhost:5000/api";

function loadDashboard() {
  fetch(`${API}/stats/students`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("studentsCount").innerText = data.total;
    });

  fetch(`${API}/stats/subjects`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("subjectsCount").innerText = data.total;
    });

  fetch(`${API}/stats/streams`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("streamsCount").innerText = data.total;
    });

  fetch(`${API}/stats/scores`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("scoresCount").innerText = data.total;
    });
}

loadDashboard();