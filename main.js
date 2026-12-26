let taskInput = document.getElementById("taskInput");

let taskButton = document.getElementById("taskButton");

let taskList = document.getElementById("taskList");

let taskCounter = document.getElementById("taskCounter");

let remainingTasks = 0;

function updateCounter() {
    if (remainingTasks === 1) {
        taskCounter.textContent = "1 remaining task";
    } else {
        taskCounter.textContent = remainingTasks + " remaining tasks";
    }
}

taskButton.addEventListener("click", function() {
    taskInput.value = taskInput.value.trim();
    if (taskInput.value != "") {

        let newTask = document.createElement("li");

        let taskText = document.createElement("span");
        taskText.textContent = taskInput.value;
        newTask.appendChild(taskText);

        taskList.appendChild(newTask);

        taskInput.value = "";

        remainingTasks++;
        updateCounter();

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        newTask.appendChild(deleteButton);

        let taskCheckbox = document.createElement("input");

        taskCheckbox.type = "checkbox";

        newTask.appendChild(taskCheckbox);

        deleteButton.addEventListener("click", function() {
            newTask.remove();
            if (!taskCheckbox.checked) {
                remainingTasks--;
            }
            updateCounter();
        });

        taskCheckbox.addEventListener("change", function() {
            if (taskCheckbox.checked) {
                newTask.classList.add("completed");
                remainingTasks--;
            } else {
                newTask.classList.remove("completed");
                remainingTasks++;
            }
            updateCounter();
        });
    }
});

taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        taskButton.click();
    }
});