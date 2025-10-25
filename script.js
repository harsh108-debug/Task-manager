const taskInput = document.getElementById("taskInput");
const categorySelect = document.getElementById("categorySelect");
const dueDate = document.getElementById("dueDate");
const addTaskBtn = document.getElementById("addTaskBtn");
const tasksContainer = document.getElementById("tasks");

const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");
const filterStatus = document.getElementById("filterStatus");

const totalTasksEl = document.getElementById("totalTasks");
const completedTasksEl = document.getElementById("completedTasks");
const pendingTasksEl = document.getElementById("pendingTasks");
const progressFill = document.getElementById("progressFill");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateDashboard() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const progress = total ? (completed / total) * 100 : 0;

  totalTasksEl.textContent = total;
  completedTasksEl.textContent = completed;
  pendingTasksEl.textContent = pending;
  progressFill.style.width = `${progress}%`;
}

function renderTasks() {
  tasksContainer.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    const matchesSearch = task.name.toLowerCase().includes(searchInput.value.toLowerCase());
    const matchesCategory = filterCategory.value === "all" || task.category === filterCategory.value;
    const matchesStatus =
      filterStatus.value === "all" ||
      (filterStatus.value === "completed" && task.completed) ||
      (filterStatus.value === "pending" && !task.completed);
    return matchesSearch && matchesCategory && matchesStatus;
  });

  if (filteredTasks.length === 0) {
    tasksContainer.innerHTML = `<p style="text-align:center;color:#999;">No tasks found.</p>`;
    updateDashboard();
    return;
  }

  const today = new Date().toISOString().split("T")[0];

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    const isOverdue = task.dueDate && task.dueDate < today && !task.completed;

    li.className = `task ${task.completed ? "completed" : ""} ${isOverdue ? "overdue" : ""}`;
    li.innerHTML = `
      <div>
        <span class="task-name">${task.name}</span> 
        <small>(${task.category}) - ${task.dueDate}</small>
      </div>
      <div>
        <button onclick="toggleTask(${index})">✔️</button>
        <button onclick="editTask(${index})">✏️</button>
        <button onclick="deleteTask(${index})">🗑️</button>
      </div>
    `;
    tasksContainer.appendChild(li);
  });

  updateDashboard();
}

addTaskBtn.addEventListener("click", () => {
  const name = taskInput.value.trim();
  const category = categorySelect.value;
  const date = dueDate.value;

  if (!name) return alert("Please enter a task name!");

  tasks.push({
    name,
    category,
    dueDate: date || "No deadline",
    completed: false,
  });

  saveTasks();
  renderTasks();
  taskInput.value = "";
  dueDate.value = "";
});

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const newName = prompt("Edit task name:", tasks[index].name);
  if (newName !== null) tasks[index].name = newName.trim() || tasks[index].name;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  if (confirm("Delete this task?")) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }
}

// Filter listeners
searchInput.addEventListener("input", renderTasks);
filterCategory.addEventListener("change", renderTasks);
filterStatus.addEventListener("change", renderTasks);

// Initial render
renderTasks();
// settings.js
document.addEventListener("DOMContentLoaded", () => {
  const themeMode = document.getElementById("theme-mode");
  const fontSize = document.getElementById("font-size");
  const accentColor = document.getElementById("accent-color");
  const saveBtn = document.getElementById("save-settings");

  // Load saved settings (if any)
  const savedSettings = JSON.parse(localStorage.getItem("userSettings")) || {};
  applySettings(savedSettings);

  // Populate dropdowns from saved settings
  if (savedSettings.theme) themeMode.value = savedSettings.theme;
  if (savedSettings.fontSize) fontSize.value = savedSettings.fontSize;
  if (savedSettings.accentColor) accentColor.value = savedSettings.accentColor;

  // Save button click handler
  saveBtn.addEventListener("click", () => {
    const settings = {
      theme: themeMode.value,
      fontSize: fontSize.value,
      accentColor: accentColor.value
    };

    // Save to localStorage
    localStorage.setItem("userSettings", JSON.stringify(settings));

    // Apply changes instantly
    applySettings(settings);
  });

  // Apply settings to the page
  function applySettings(settings) {
    document.body.style.backgroundColor = settings.theme === "dark" ? "#121212" : "#ffffff";
    document.body.style.color = settings.theme === "dark" ? "#f1f1f1" : "#222";

    if (settings.fontSize === "small") document.body.style.fontSize = "14px";
    else if (settings.fontSize === "large") document.body.style.fontSize = "18px";
    else document.body.style.fontSize = "16px";

    document.documentElement.style.setProperty("--accent-color", settings.accentColor || "#007bff");
  }
});
