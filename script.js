const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const error = document.getElementById("error");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

const clearAll = document.getElementById("clearAll");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {

    totalTasks.textContent = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    completedTasks.textContent = completed;
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");
        li.className = "task";

        const span = document.createElement("span");
        span.textContent = task.text;

        if(task.completed){
            span.classList.add("completed");
        }

        const actions = document.createElement("div");
        actions.className = "actions";

        const completeBtn = document.createElement("button");
        completeBtn.className = "completeBtn";
        completeBtn.innerHTML = "✓";

        completeBtn.onclick = () => {

            tasks[index].completed =
            !tasks[index].completed;

            saveTasks();
            renderTasks();
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "deleteBtn";
        deleteBtn.innerHTML = "🗑";

        deleteBtn.onclick = () => {

            tasks.splice(index,1);

            saveTasks();
            renderTasks();
        };

        actions.appendChild(completeBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);
    });

    updateStats();
}

function addTask() {

    const text = taskInput.value.trim();

    if(text === ""){

        error.textContent =
        "Please enter a task.";

        return;
    }

    error.textContent = "";

    tasks.push({
        text:text,
        completed:false
    });

    taskInput.value = "";

    saveTasks();
    renderTasks();
}

addBtn.addEventListener(
    "click",
    addTask
);

taskInput.addEventListener(
    "keypress",
    function(e){

        if(e.key === "Enter"){
            addTask();
        }
    }
);

clearAll.addEventListener(
    "click",
    function(){

        if(confirm("Delete all tasks?")){

            tasks = [];

            saveTasks();
            renderTasks();
        }
    }
);

renderTasks();