const taskForm = document.getElementById("task-form");
const taskName = document.getElementById("task-name");
const taskDeadline = document.getElementById("task-deadline");
const taskMinutes = document.getElementById("task-minutes");

const taskList = document.getElementById("task-list");
const planSummary = document.getElementById("plan-summary");
const progressBar = document.getElementById("progress-bar");
const planEmpty = document.getElementById("plan-empty");
const clearPlan = document.getElementById("clear-plan");


let tasks = [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (taskName.value.trim() === "" ) {
        alert("Please enter a task name.");
        return;
    }

    console.log("Form Submitted!");
    let name = taskName.value;
    let deadline = taskDeadline.value;
    let minutes = Number(taskMinutes.value);

    let task = {
        name: name,
        deadline: deadline,
        minutes: minutes,
        completed: false
    }

tasks.push(task); 
saveTasks();
displayTasks();
taskForm.reset();

console.log(task);
});


function displayTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
            planEmpty.hidden = false;
        }
        else {
            planEmpty.hidden = true;
        }

    for (let i = 0; i < tasks.length; i++) {
        let taskItem = document.createElement("li");
        taskItem.textContent = tasks[i].name;
        taskList.appendChild(taskItem);

        
    }
}

console.log(taskForm);
console.log(taskName);
console.log(taskDeadline);
console.log(taskMinutes);
console.log(tasks);