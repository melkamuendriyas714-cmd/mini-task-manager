
function addTask() {

    let input = document.getElementById("taskInput");

    let taskList = document.getElementById("taskList");

    // Get the text entered by the user
    let taskText = input.value;

    // Check if the input is empty
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new task div
    let task = document.createElement("div");

    // Give the task a class name
    task.classList.add("task");

    // Create task text
    let text = document.createElement("span");
    text.textContent = taskText;

    // Create delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("deleteBtn");

    // Remove task when delete button is clicked
    deleteBtn.onclick = function() {
        task.remove();
    };

    // Add text and delete button to task
    task.appendChild(text);
    task.appendChild(deleteBtn);

    // Add task to the task list
    taskList.appendChild(task);

    // Clear input
    input.value = "";
}


// Change between dark and light themes
function changeTheme() {

    if (document.body.style.backgroundColor === "black") {

        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";

    } else {

        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";

    }

}
