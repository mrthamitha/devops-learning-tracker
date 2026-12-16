const taskForm = document.querySelector("#taskForm");
const taskTitle = document.querySelector("#taskTitle");
const taskCategory = document.querySelector("#taskCategory");
const taskList = document.querySelector("#taskList");
const emptyMessage = document.querySelector("#emptyMessage");
const progressText = document.querySelector("#progressText");
const progressTrack = document.querySelector("#progressTrack");
const progressBar = document.querySelector("#progressBar");
const clearCompletedButton = document.querySelector("#clearCompleted");
const categoryFilter = document.querySelector("#categoryFilter");
const taskSearch = document.querySelector("#taskSearch");
let tasks = JSON.parse(localStorage.getItem("devopsTasks") || "[]");


function renderTasks() {
  localStorage.setItem("devopsTasks", JSON.stringify(tasks));  
  taskList.innerHTML = "";
  
  const selectedCategory = categoryFilter.value;
const searchTerm = taskSearch.value.trim().toLowerCase();

const visibleTasks = tasks.filter((task) => {
  const matchesCategory =
    selectedCategory === "all" || task.category === selectedCategory;

  const matchesSearch = `${task.title} ${task.category}`
    .toLowerCase()
    .includes(searchTerm);

  return matchesCategory && matchesSearch;
});

  emptyMessage.hidden = visibleTasks.length > 0;
  
  if (tasks.length === 0) {
    emptyMessage.textContent = "No tasks yet. Add your first learning task above.";
  } else if (visibleTasks.length === 0) {
    emptyMessage.textContent = "No tasks match your search or category.";
  }

  visibleTasks.forEach((task) => {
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

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "edit-button";
    editButton.textContent = "Edit";

    editButton.addEventListener("click",() => {
      const newTitle = prompt("Edit task title:", task.title);

      if (newTitle === null) return;

      const trimmedTitle = newTitle.trim();
      if (trimmedTitle === "") return;

      task.title = trimmedTitle;
      renderTasks();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";

    
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      renderTasks();
    });

    taskItem.append(taskLabel, editButton, deleteButton);
    taskList.appendChild(taskItem);
  });

  updateProgress();
}


function updateProgress() {
  let completedCount = 0;

  for (const task of tasks) {
    if (task.completed) {
      completedCount++;
    }
  }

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

categoryFilter.addEventListener("change", renderTasks);

taskSearch.addEventListener("input", renderTasks);

renderTasks();