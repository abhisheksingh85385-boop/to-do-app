// Application State
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

// Save State
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render Tasks
function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = task.completed
            ? "task completed"
            : "task";

        li.dataset.id = task.id;

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">
                <button class="complete-btn">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="edit-btn">
                    Edit
                </button>

                <button class="delete-btn">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

// Create Task
function addTask() {

    const text = taskInput.value.trim();

    if (!text) return;

    const task = {
        id: Date.now(),
        text,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

// Event: Add Task
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

// Event Delegation
taskList.addEventListener("click", (e) => {

    const li = e.target.closest(".task");

    if (!li) return;

    const taskId = Number(li.dataset.id);

    // Delete
    if (e.target.classList.contains("delete-btn")) {

        tasks = tasks.filter(task => task.id !== taskId);

        saveTasks();
        renderTasks();
    }

    // Complete
    if (e.target.classList.contains("complete-btn")) {

        tasks = tasks.map(task =>
            task.id === taskId
                ? { ...task, completed: !task.completed }
                : task
        );

        saveTasks();
        renderTasks();
    }

    // Edit
    if (e.target.classList.contains("edit-btn")) {

        const task = tasks.find(task => task.id === taskId);

        const updatedText = prompt(
            "Edit Task:",
            task.text
        );

        if (
            updatedText !== null &&
            updatedText.trim() !== ""
        ) {
            task.text = updatedText.trim();

            saveTasks();
            renderTasks();
        }
    }
});

// Filters
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        renderTasks();
    });
});

// Initial Render
renderTasks();