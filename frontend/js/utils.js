function showToast(message, type = "success") {
  const toast = document.createElement("div");

  toast.className = `alert alert-${type} alert-dismissible`;

  toast.innerHTML = message;

  document.getElementById("toastContainer").appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}
function loadFromStorage(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function exportData() {
  const data = {
    students: loadFromStorage("students"),
    courses: loadFromStorage("courses"),
  };

  const json = JSON.stringify(data, null, 2);

  const blob = new Blob([json], { type: "application/json" });

  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "skillhub-data.json";
  a.click();

  showToast("📦 Data exported!", "success");
}
function renderAll() {
  displayStudents();
  displayCourses();
}
document.getElementById("importFile").addEventListener("change", function (e) {
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.onload = function (ev) {
    const data = JSON.parse(ev.target.result);
    students = data.students;
    courses = data.courses;
    saveToStorage("students", students);
    saveToStorage("courses", courses);
    showToast("📦 Data imported!", "success");
    renderAll();
  };
  reader.readAsText(file);
});
