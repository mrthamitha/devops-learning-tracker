const taskForm = document.querySelector("#taskForm");
const taskTitle = document.querySelector("#taskTitle");
const taskCategory = document.querySelector("#taskCategory");
const taskList = document.querySelector("#taskList");
const emptyMessage = document.querySelector("#emptyMessage");
const progressText = document.querySelector("#progressText");
const progressTrack = document.querySelector("#progressTrack");
const progressBar = document.querySelector("#progressBar");
const clearCompletedButton = document.querySelector("#clearCompleted");


let tasks = JSON.parse(localStorage.getItem("devopsTasks") || "[]");


function renderTasks() {
  localStorage.setItem("devopsTasks", JSON.stringify(tasks));  
  taskList.innerHTML = "";
  emptyMessage.hidden = tasks.length > 0;

  tasks.forEach((task) => {
    const taskItem = document.createElement("li");
    taskItem.className = "task-item";

    const taskLabel = document.createElement("label");
    taskLabel.className = "task-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      renderTasks();
    });

    const taskText = document.createElement("span");
    taskText.textContent = `${task.title} — ${task.category}`;

    if (task.completed) {
      taskText.classList.add("is-complete");
    }

    taskLabel.append(checkbox, taskText);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";

    
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      renderTasks();
    });

    taskItem.append(taskLabel, deleteButton);
    taskList.appendChild(taskItem);
  });

  updateProgress();
}


function updateProgress() {
  const completedCount = tasks.filter((task) => task.completed).length;
  const percentage =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  progressText.textContent =
    `${completedCount} of ${tasks.length} tasks completed`;
  progressBar.style.width = `${percentage}%`;
  progressTrack.setAttribute("aria-valuenow", percentage);
}


taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskTitle.value.trim();
  const category = taskCategory.value;

  if (title === "") return;

  tasks.push({
    id: Date.now(),
    title: title,
    category: category,
    completed: false
  });

  renderTasks();
  taskForm.reset();
});


clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  renderTasks();
});


renderTasks();