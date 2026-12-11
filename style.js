
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const emptyMessage = document.getElementById("emptyMessage");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = [];
let currentFilter = "all";

// Add a new task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    renderTasks();
}

// Display tasks
function renderTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <div class="task-left">
                <input type="checkbox"
                    class="complete-checkbox"
                    ${task.completed ? "checked" : ""}>
                <span></span>
            </div>

            <button class="delete-btn">Delete</button>
        `;

        // Safely display user-entered task text
        li.querySelector("span").textContent = task.text;

        li.querySelector(".complete-checkbox").addEventListener("change", () => {
            toggleTask(task.id);
        });

        li.querySelector(".delete-btn").addEventListener("click", () => {
            deleteTask(task.id);
        });

        taskList.appendChild(li);
    });

    updateTaskCount();

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";
}

// Mark task as complete or incomplete
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    renderTasks();
}

// Delete a task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    renderTasks();
}

// Update task counter
function updateTaskCount() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;

    taskCount.textContent =
        `${total} tasks | ${completed} completed`;
}

// Filter tasks
filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();
    });
});

// Add button event
addBtn.addEventListener("click", addTask);

// Add task using Enter key
taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

// Initial display
renderTasks();
