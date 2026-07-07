console.log(" Welcome to SkillHub");
let students = JSON.parse(localStorage.getItem("students")) || [];
displayStudents(); // render on load
let courses = JSON.parse(localStorage.getItem("courses")) || [];
displayCourses();
if (localStorage.getItem("darkMode") === "on") {
  document.body.classList.add("dark");
}
showToast("Welcome to SkillHub LMS");
let name = prompt("Enter your name");
showToast("Welcome " + name);
console.log(name);
document.getElementById("joinBtn").innerHTML = "Enroll Today";
document.getElementById("joinBtn").innerHTML = "Enroll Today";
document.getElementById("joinBtn").style.background = "green";
let btn = document.getElementById("joinBtn");
// Step 2: add the event listener
btn.addEventListener(
  "click", // ← Part 1: event type
  function () {
    // ← Part 2: callback
    showToast("Hello!"); // ← Part 3: your code
  },
);
let joinBtn = document.getElementById("joinBtn");
joinBtn.addEventListener("click", function () {
  showToast("Registration Starts Soon!");
});
let themes = ["#dbeafe", "#dcfce7", "#fce7f3", "#fff"];
let t = 0;

function cycleTheme() {
  t = (t + 1) % themes.length;
  document.body.style.background = themes[t];
}

document.getElementById("themeBtn").addEventListener("click", cycleTheme);
document.getElementById("themeBtn2").addEventListener("click", cycleTheme);
let total = 6; // starts at 6
document.getElementById("addCourse").addEventListener("click", function () {
  total++; // increment
  document.getElementById("count").innerHTML = total; // update DOM
});
let today = new Date();
document.getElementById("date").innerHTML = today.toDateString();

// js/dashboard.jss
document.getElementById("dashName").innerHTML = name;
document.getElementById("dashDate").innerHTML = new Date().toDateString();

let dashCourseCount = 6;
document.getElementById("addBtn").addEventListener("click", function () {
  dashCourseCount++;
  document.getElementById("dashCount").innerHTML = dashCourseCount;
});

document.getElementById("startBtn").addEventListener("click", function () {
  showToast("Welcome to your learning journey!");
});
const form = document.getElementById("registrationForm");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  let name = document.getElementById("name").value.trim();
  let Email = document.getElementById("Email").value.trim();
  let password = document.getElementById("password").value;
  let message = document.getElementById("message");
  let course = document.getElementById("course").value;
  let mobile = document.getElementById("phone").value.trim();
  let confirmPassword = document.getElementById("confirmPassword").value;
  let terms = document.getElementById("terms").checked;
  if (name === "") {
    message.innerHTML = "Name is required";
    message.style.color = "red";
    return;
  }
  if (Email === "") {
    message.innerHTML = "Email is required";
    message.style.color = "red";
    return;
  }
  if (course === "") {
    message.innerHTML = "Please select a course.";
    message.style.color = "red";
    return;
  }
  if (password.length < 6) {
    message.innerHTML = "Password must be at least 6 characters";
    message.style.color = "red";
    return;
  }
  if (mobile.length !== 10 || isNaN(mobile)) {
    document.getElementById("mobile").classList.add("is-invalid");
    document.getElementById("mobileError").innerHTML =
      "Mobile number must be 10 digits";
    document.getElementById("mobileError").style.color = "red";
    return;
  }
  if (password !== confirmPassword) {
    message.innerHTML = "Passwords do not match";
    message.style.color = "red";
    return;
  }
  if (!terms) {
    message.innerHTML = "You must agree to the terms and conditions";
    message.style.color = "red";
    return;
  }
  let student = {
    name: name,
    email: Email,
    course: course,
    status: "Active",
  };

  if (editIndex === -1) {
    students.push(student); // CREATE
  } else {
    students[editIndex] = student; // UPDATE
    editIndex = -1;
  }

  saveToStorage("students", students);
  console.log(students);
  displayStudents();

  message.innerHTML =
    "🎉 Welcome " +
    name +
    "<br>" +
    "You have successfully enrolled in <br>" +
    "<strong>" +
    course +
    "</strong>";

  message.style.color = "green";

  form.reset();
  document.getElementById("submitBtn").textContent = "Register";
});
function displayStudents(list = students) {
  let tbody = document.getElementById("studentTableBody");
  tbody.innerHTML = "";
  list.forEach((s, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.course}</td>
        <td>
        <span class="badge ${s.status === "Active" ? "bg-success" : "bg-secondary"}">
          ${s.status}
        </span>
        </td>
        <td>
          <button onclick="editStudent(${index})" class="btn btn-sm btn-outline-primary">Edit</button>
          <button onclick="deleteStudent(${index})" class="btn btn-sm btn-outline-danger">Delete</button>
        </td>
      </tr>
    `;
  });
  updateStats();
}

let editIndex = -1; // -1 = "not editing, adding new"

function editStudent(index) {
  editIndex = index;
  document.getElementById("name").value = students[index].name;
  document.getElementById("Email").value = students[index].email;
  document.getElementById("course").value = students[index].course;
  document.getElementById("submitBtn").textContent = "Update Student";
}

function deleteStudent(index) {
  if (confirm("Delete this student?")) {
    students.splice(index, 1);
    saveToStorage("students", students);
    displayStudents();
  }
}
document.getElementById("searchBox").addEventListener("keyup", function () {
  let keyword = this.value.toLowerCase();
  let filtered = students.filter(function (s) {
    return s.name.toLowerCase().includes(keyword);
  });
  displayStudents(filtered);
});
function updateStats() {
  document.getElementById("totalCount").textContent = students.length;
  document.getElementById("htmlCount").textContent = students.filter(
    (s) => s.course === "HTML & CSS",
  ).length;
  document.getElementById("jsCount").textContent = students.filter(
    (s) => s.course === "JavaScript",
  ).length;
  document.getElementById("reactCount").textContent = students.filter(
    (s) => s.course === "React.js",
  ).length;
  document.getElementById("nodeCount").textContent = students.filter(
    (s) => s.course === "Node.js",
  ).length;
  document.getElementById("expressCount").textContent = students.filter(
    (s) => s.course === "Express.js",
  ).length;
  document.getElementById("mongoCount").textContent = students.filter(
    (s) => s.course === "MongoDB",
  ).length;
}

function clearAll() {
  if (confirm("Delete ALL students?")) {
    students = [];
    localStorage.removeItem("students");
    displayStudents();
  }
}
document.getElementById("clearAllBtn").addEventListener("click", clearAll);
const courseImages = {
  "HTML & CSS": "assets/html.png",
  JavaScript: "assets/js.jpg",
  "React.js": "assets/react.jpg",
  "Node.js": "assets/node.jpg",
  "Express.js": "assets/express.png",
  MongoDB: "assets/mongodb.png",
};
let courseEditIndex = -1;

function editCourse(index) {
  courseEditIndex = index;
  document.getElementById("courseName").value = courses[index].name;
  document.getElementById("trainer").value = courses[index].trainer;
  document.getElementById("duration").value = courses[index].duration;
  document.getElementById("fee").value = courses[index].fee;
  document.getElementById("rating").value = courses[index].rating;
  document.getElementById("addCourseBtn").textContent = "Update Course";
}
function addCourse() {
  const course = {
    name: document.getElementById("courseName").value,
    trainer: document.getElementById("trainer").value,
    duration: document.getElementById("duration").value,
    fee: document.getElementById("fee").value,
    image: courseImages[document.getElementById("courseName").value],
    rating: document.getElementById("rating").value,
  };

  if (courseEditIndex === -1) {
    courses.push(course);
  } else {
    courses[courseEditIndex] = course;
    courseEditIndex = -1;
    document.getElementById("addCourseBtn").textContent = "Add Course";
  }

  displayCourses();
  saveCourses();
}

document.getElementById("addCourseBtn").addEventListener("click", addCourse);

function displayCourses(data = courses) {
  let html = "";
  if (data.length === 0) {
    html = "No Courses Available";
  }
  data.forEach((course, index) => {
    html += `
      <div class="col-md-4">
        <div class="card shadow">
          <img src="${course.image}" class="card-img-top" alt="${course.name}">
          <div class="card-body">
            <h4>${course.name}</h4>
            <p>Trainer: ${course.trainer} · ${course.duration} Weeks</p>
            <p>₹${course.fee} · ⭐ ${course.rating}</p>
<button onclick="editCourse(${index})" class="btn btn-outline-primary w-100 mb-2">Edit</button>
            <button onclick="deleteCourse(${index})" class="btn btn-danger w-100">Delete</button>          </div>
        </div>
      </div>
    `;
  });
  document.getElementById("courseContainer").innerHTML = html;
  updateDashboard();
}
function saveCourses() {
  saveToStorage("courses", courses);
}

function deleteCourse(index) {
  if (!confirm("Are you sure you want to delete this course?")) return;
  courses.splice(index, 1);
  displayCourses();
  saveCourses();
}

function updateDashboard() {
  document.getElementById("totalCourses").innerHTML = courses.length;
  const avgFee = courses.length
    ? (
        courses.reduce((sum, c) => sum + Number(c.fee), 0) / courses.length
      ).toFixed(0)
    : 0;
  document.getElementById("avgFee").innerHTML = "₹" + avgFee;
}
document.getElementById("searchCourse").addEventListener("keyup", function () {
  const keyword = this.value.toLowerCase();
  const filtered = courses.filter((course) =>
    course.name.toLowerCase().includes(keyword),
  );
  displayCourses(filtered);
});
document.getElementById("darkBtn").addEventListener("click", () => {
  document.body.style.background = "";
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "darkMode",
    document.body.classList.contains("dark") ? "on" : "off",
  );
});

document.getElementById("exportBtn").addEventListener("click", exportData);
function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
document.getElementById("logoutBtn").addEventListener("click", () => {
  if (confirm("Are you sure?")) {
    localStorage.clear();
    location.reload();
  }
});
document.getElementById("settingsBtn").addEventListener("click", () => {
  const panel = document.getElementById("settingsPanel");
  panel.style.display = panel.style.display === "none" ? "block" : "none";
});

document.getElementById("saveSettingsBtn").addEventListener("click", () => {
  const lmsName = document.getElementById("lmsNameInput").value;
  const themeColor = document.getElementById("themeColorInput").value;

  if (lmsName) {
    document.querySelector("header h1").innerHTML = lmsName;
    localStorage.setItem("lmsName", lmsName);
  }
  if (themeColor) {
    document.documentElement.style.setProperty("--gold", themeColor);
    localStorage.setItem("themeColor", themeColor);
  }
  showToast("Settings saved!", "success");
});

if (localStorage.getItem("lmsName")) {
  document.querySelector("header h1").innerHTML =
    localStorage.getItem("lmsName");
}
if (localStorage.getItem("themeColor")) {
  document.documentElement.style.setProperty(
    "--gold",
    localStorage.getItem("themeColor"),
  );
}
