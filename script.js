const taskBox = document.getElementById("taskBox");
const dateBox = document.getElementById("dateBox");
const timeBox = document.getElementById("timeBox");
const priorityBox = document.getElementById("priorityBox");

const searchBox = document.getElementById("searchBox");
const statusBox = document.getElementById("statusBox");
const filterDate = document.getElementById("filterDate");
const priorityFilter = document.getElementById("priorityFilter");

const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  taskList.innerHTML = "";

  let filtered = tasks.filter(task => {
    const searchMatch = task.text.toLowerCase().includes(searchBox.value.toLowerCase());
    const statusMatch = (statusBox.value === "All") ||
                        (statusBox.value === "Completed" && task.completed) ||
                        (statusBox.value === "Pending" && !task.completed);
    const dateMatch = !filterDate.value || task.date === filterDate.value;
    const priorityMatch = (priorityFilter.value === "All" || task.priority === priorityFilter.value);

    return searchMatch && statusMatch && dateMatch && priorityMatch;
  });

  filtered.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const taskInfo = document.createElement("div");
    taskInfo.classList.add("task-info");
    taskInfo.innerHTML = `
      <strong>${task.text}</strong>
      <small>${task.date || ""} ${task.time || ""} | Priority: ${task.priority}</small>
    `;

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.classList.add("complete-btn");
    completeBtn.onclick = () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏";
    editBtn.classList.add("edit-btn");
    editBtn.onclick = () => {
      let newText = prompt("Edit task:", task.text);
      if (newText) {
        tasks[index].text = newText;
        saveTasks();
      }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
    };

    actions.append(completeBtn, editBtn, deleteBtn);
    li.append(taskInfo, actions);
    taskList.appendChild(li);
  });
}

function addTask() {
  const text = taskBox.value.trim();
  const date = dateBox.value;
  const time = timeBox.value;
  const priority = priorityBox.value;

  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  tasks.push({ text, date, time, priority, completed: false });
  saveTasks();
  taskBox.value = "";
  dateBox.value = "";
  timeBox.value = "";
  priorityBox.value = "Low";
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function applyFilters() {
  renderTasks();
}

function clearFilters() {
  searchBox.value = "";
  statusBox.value = "All";
  filterDate.value = "";
  priorityFilter.value = "All";
  renderTasks();
}

// Enter key to add task
taskBox.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});

// Live search
searchBox.addEventListener("input", renderTasks);

// Initial render
renderTasks();
