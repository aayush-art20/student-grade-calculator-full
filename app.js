const DEFAULT_SUBJECTS = [
  "GitHub", "EVS", "Signal Transformation", "Data Science",
  "Programming for AI", "Machine Learning"
];

const STORAGE_KEY = "gradespace-subjects-v1";
let subjects = loadSubjects();
let editingId = null;

const $ = (id) => document.getElementById(id);
const dialog = $("subjectDialog");
const form = $("subjectForm");

function loadSubjects() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) return JSON.parse(saved);
  } catch (error) {
    console.warn("Could not load saved subjects:", error);
  }
  return DEFAULT_SUBJECTS.map((name, index) => ({
    id: `subject-${index + 1}`, name, obtained: null, maximum: 100
  }));
}

function saveSubjects() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(subjects));
  } catch (error) {
    $("subjectHint").textContent = "Browser storage is unavailable; changes may not persist.";
  }
}

function getGrade(percent) {
  if (percent >= 90) return { grade: "A+", label: "Outstanding", className: "grade-a" };
  if (percent >= 80) return { grade: "A", label: "Excellent", className: "grade-b" };
  if (percent >= 70) return { grade: "B", label: "Very good", className: "grade-c" };
  if (percent >= 60) return { grade: "C", label: "Good", className: "grade-d" };
  if (percent >= 50) return { grade: "D", label: "Pass", className: "grade-e" };
  return { grade: "F", label: "Needs work", className: "grade-f" };
}

function formatNumber(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function renderSubjects() {
  const rows = $("subjectRows");
  rows.replaceChildren();

  if (subjects.length === 0) {
    const tr = document.createElement("tr");
    tr.className = "empty-row";
    const td = document.createElement("td");
    td.colSpan = 5;
    td.textContent = "No subjects yet. Add a subject to begin.";
    tr.append(td);
    rows.append(tr);
  }

  subjects.forEach((subject) => {
    const tr = document.createElement("tr");
    const name = document.createElement("td");
    name.textContent = subject.name;
    const marks = document.createElement("td");
    const gradeCell = document.createElement("td");
    const status = document.createElement("td");
    const actions = document.createElement("td");

    if (subject.obtained === null || subject.obtained === undefined) {
      marks.textContent = "Not entered";
      gradeCell.textContent = "—";
      status.textContent = "Pending";
      status.className = "status";
    } else {
      const percent = (subject.obtained / subject.maximum) * 100;
      const result = getGrade(percent);
      marks.textContent = `${formatNumber(subject.obtained)} / ${formatNumber(subject.maximum)}`;
      const pill = document.createElement("span");
      pill.className = `grade-pill ${result.className}`;
      pill.textContent = result.grade;
      gradeCell.append(pill);
      status.textContent = percent >= 50 ? "On track" : "Needs review";
      status.className = `status ${percent >= 50 ? "pass" : "review"}`;
    }

    const edit = document.createElement("button");
    edit.className = "text-btn";
    edit.textContent = subject.obtained == null ? "Add marks" : "Edit";
    edit.setAttribute("aria-label", `Edit ${subject.name}`);
    edit.addEventListener("click", () => openEditor(subject.id));
    const remove = document.createElement("button");
    remove.className = "delete-btn";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Remove ${subject.name}`);
    remove.addEventListener("click", () => removeSubject(subject.id));
    actions.append(edit, remove);
    tr.append(name, marks, gradeCell, status, actions);
    rows.append(tr);
  });

  renderSummary();
  $("subjectHint").textContent = subjects.length
    ? "Select a subject to enter or update its marks."
    : "Your subject-wise results will appear here.";
}

function renderSummary() {
  const completed = subjects.filter((s) => s.obtained !== null && s.obtained !== undefined);
  const obtained = completed.reduce((sum, s) => sum + s.obtained, 0);
  const maximum = completed.reduce((sum, s) => sum + s.maximum, 0);
  const percent = maximum ? (obtained / maximum) * 100 : null;

  $("subjectCount").textContent = subjects.length;
  $("overallPercent").textContent = percent === null ? "—" : `${percent.toFixed(1)}%`;
  $("overallCgpa").textContent = percent === null ? "—" : (percent / 9.5).toFixed(2);
  $("marksTotal").textContent = maximum ? formatNumber(obtained) : "—";
  $("marksOutOf").textContent = maximum ? `Out of ${formatNumber(maximum)} marks` : "Enter your results";
  $("percentCaption").textContent = completed.length
    ? `Based on ${completed.length} completed subject(s)`
    : "Add marks to get started";
}

function openEditor(id = null) {
  editingId = id;
  const subject = subjects.find((item) => item.id === id);
  $("subjectForm").reset();
  $("formError").textContent = "";
  $("subjectName").value = subject ? subject.name : "";
  $("marksObtained").value = subject && subject.obtained !== null ? subject.obtained : "";
  $("maxMarks").value = subject ? subject.maximum : 100;
  $("subjectName").readOnly = Boolean(subject);
  $("subjectDialog").querySelector("h2").textContent = subject ? "Update marks" : "Add a subject";
  $("saveSubjectBtn").textContent = subject ? "Save changes" : "Save subject";
  dialog.showModal();
  $("subjectName").focus();
}

function removeSubject(id) {
  const subject = subjects.find((item) => item.id === id);
  if (!subject || !window.confirm(`Remove ${subject.name} from this semester?`)) return;
  subjects = subjects.filter((item) => item.id !== id);
  saveSubjects();
  renderSubjects();
}

function validateSubject(name, obtained, maximum) {
  if (!name.trim()) return "Please enter a subject name.";
  if (!Number.isFinite(obtained) || !Number.isFinite(maximum)) return "Enter valid marks.";
  if (maximum <= 0 || obtained < 0) return "Marks cannot be negative and maximum must be above zero.";
  if (obtained > maximum) return "Obtained marks cannot exceed maximum marks.";
  if (subjects.some((s) => s.name.toLowerCase() === name.trim().toLowerCase() && s.id !== editingId)) {
    return "This subject has already been added.";
  }
  return "";
}

$("addSubjectBtn").addEventListener("click", () => openEditor());
$("subjectForm").addEventListener("submit", (event) => {
  if (event.submitter && event.submitter.value === "cancel") return;
  event.preventDefault();
  const name = $("subjectName").value.trim();
  const obtained = Number($("marksObtained").value);
  const maximum = Number($("maxMarks").value);
  const error = validateSubject(name, obtained, maximum);
  if (error) {
    $("formError").textContent = error;
    return;
  }

  if (editingId) {
    subjects = subjects.map((s) => s.id === editingId ? { ...s, obtained, maximum } : s);
  } else {
    subjects.push({ id: `subject-${Date.now()}`, name, obtained, maximum });
  }
  saveSubjects();
  renderSubjects();
  dialog.close();
});

$("resetBtn").addEventListener("click", () => {
  if (!window.confirm("Reset the calculator to the six semester subjects?")) return;
  subjects = DEFAULT_SUBJECTS.map((name, index) => ({
    id: `subject-${index + 1}`, name, obtained: null, maximum: 100
  }));
  saveSubjects();
  renderSubjects();
});

$("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  $("themeToggle").textContent = dark ? "☀" : "☾";
  try { localStorage.setItem("gradespace-theme", dark ? "dark" : "light"); } catch (_) {}
});

try {
  if (localStorage.getItem("gradespace-theme") === "dark") {
    document.body.classList.add("dark");
    $("themeToggle").textContent = "☀";
  }
} catch (_) {}

renderSubjects();
