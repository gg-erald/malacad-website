// connections to html elements
const taskForm = document.getElementById("task-form");
const taskName = document.getElementById("task-name");
const taskDeadline = document.getElementById("task-deadline");
const taskMinutes = document.getElementById("task-minutes");

const taskList = document.getElementById("task-list");
const planSummary = document.getElementById("plan-summary");
const progressBar = document.getElementById("progress-bar");
const planEmpty = document.getElementById("plan-empty");
const clearPlan = document.getElementById("clear-plan");

//task array to hold tasks
let tasks = [];

//save tasks to local storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

//for when submitting the tasks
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

function loadTasks() {
    let savedTasks = localStorage.getItem("tasks");

    if (savedTasks !== null){
        tasks = JSON.parse(savedTasks);
    }}


function sortTaskByDeadline() {
    for (let i = 0; i < tasks.length; i++) {
        for (let c = i + 1; c < tasks.length; c++) {

            if (new Date(tasks[i].deadline) > new Date(tasks[c].deadline)) {

                let temporary = tasks[i];
                tasks[i] = tasks[c];
                tasks[c] = temporary;
            }
        }
    }
}

// for displaying the tasks in the list
function displayTasks() {

    sortTaskByDeadline();
    taskList.innerHTML = "";

    if (tasks.length === 0) {
            planEmpty.hidden = false;
            clearPlan.hidden = true;
        }
    else {
        planEmpty.hidden = true;
        clearPlan.hidden = false;
        }

    let completedTasks = 0;
    let totalTasks = tasks.length;

    for (let i = 0; i < tasks.length; i++) {
        let taskItem = document.createElement("li");

        let today = new Date();
        today.setHours(0, 0, 0, 0);

        let deadlineDate = new Date (tasks[i].deadline + "T00:00:00");

        let taskStatus;

        if (tasks[i].completed === true) {
            taskStatus = "Completed";
            completedTasks++;
        }
        else if (deadlineDate < today) {
            taskStatus = "Overdue";
        }
        else {
            taskStatus = "Pending";
        }

        let taskStatusText = document.createElement("p");
        taskStatusText.textContent = "Status: " + taskStatus;

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            tasks.splice(i, 1);

            saveTasks();
            displayTasks();
        });

        let taskCheckbox = document.createElement("input");
        taskCheckbox.type = "checkbox";
        taskCheckbox.checked = tasks[i].completed;

        taskCheckbox.addEventListener("change", function() {
            tasks[i].completed = taskCheckbox.checked;

            saveTasks();
            displayTasks();
        });

        let taskDeadlineText = document.createElement("p");
        taskDeadlineText.textContent = "Deadline: " + tasks[i].deadline;

        let hours = Math.floor(tasks[i].minutes / 60);
        let remainingMinutes = tasks[i].minutes % 60;

        let taskMinutesText = document.createElement("p");
        taskMinutesText.textContent = "Estimated Time: " + hours + " hours and " + remainingMinutes + " minutes";
        let taskNameText = document.createElement("span");
        taskNameText.textContent = tasks[i].name;

        taskItem.appendChild(taskCheckbox);
        taskItem.appendChild(taskNameText);
        taskItem.appendChild(deleteButton);
        taskItem.appendChild(taskDeadlineText);
        taskItem.appendChild(taskMinutesText);
        taskItem.appendChild(taskStatusText);

        taskList.appendChild(taskItem);

    }

    let progressPercentage = 0;

    if (totalTasks > 0) {
        progressPercentage = Math.round((completedTasks / totalTasks) * 100);
    }

    planSummary.textContent = completedTasks + " out of " + totalTasks + " tasks completed (" + progressPercentage + "%)";
    progressBar.style.width = progressPercentage + "%"; 

}

clearPlan.addEventListener("click", function() {
    tasks = [];
    saveTasks();
    displayTasks();
});

// for loading the previous tasks and displaying them when site's opened
loadTasks();
displayTasks();