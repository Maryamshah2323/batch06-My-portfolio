let todoInput = document.getElementById("todoInput");
let addBtn = document.getElementById("addBtn");
let todoList = document.getElementById("todoList");
let pendingText = document.getElementById("pendingText");
let taskCount = document.getElementById("taskCount");
let clearBtn = document.getElementById("clearBtn");
let emptyMessage = document.getElementById("emptyMessage");

let total = 0;

function updateCount() {

    pendingText.innerText = total + " tasks remaining";

    taskCount.innerText = total + (total === 1 ? " Task" : " Tasks");

    emptyMessage.style.display =
        total === 0 ? "block" : "none";
}

// Add new task
function addTask() {

    let text = todoInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let taskText = document.createElement("span");
    taskText.innerText = text;

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "✕";
    deleteBtn.className = "deleteBtn";

    // Delete task
    deleteBtn.addEventListener("click", function() {

        li.remove();

        total--;

        updateCount();

    });

    li.appendChild(taskText);
    li.appendChild(deleteBtn);

    todoList.appendChild(li);

    total++;

    updateCount();

    todoInput.value = "";

    todoInput.focus();
}

// Add button event
addBtn.addEventListener("click", addTask);

// Enter key event
todoInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});

// Clear all tasks
clearBtn.addEventListener("click", function() {

    todoList.innerHTML = "";

    total = 0;

    updateCount();

});

// Initial update
updateCount();