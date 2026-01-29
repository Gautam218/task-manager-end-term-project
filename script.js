const form = document.getElementById("taskForm");

const input = document.getElementById("taskInput");

const list = document.getElementById("taskList");

const filterButtons = document.querySelectorAll(".filters button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function renderTasks() {
  list.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (currentFilter === "completed") return task.completed;
    if (currentFilter === "pending") return !task.completed;
    return true;
  });

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.textContent = task.text;
    if (task.completed) li.classList.add("completed");

    const btnDiv = document.createElement("div");

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "✔";
    doneBtn.onclick = () => toggleTask(index);

    const delBtn = document.createElement("button");
    delBtn.textContent = "🗑";
    delBtn.onclick = () => deleteTask(index);

    btnDiv.appendChild(doneBtn);
    btnDiv.appendChild(delBtn);

    li.appendChild(btnDiv);
    list.appendChild(li);
  });
}

function addTask(text) {
  tasks.push({ text: text, completed: false });
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const value = input.value.trim();

  if (value === "") {
    alert("Task cannot be empty");
    return;
  }

  addTask(value);
  input.value = "";
});

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

renderTasks();