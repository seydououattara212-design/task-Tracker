// App State Variables
let tasks = [];

// Cached Element References
const taskForm = document.getElementById("taskForm");
const taskTable = document.getElementById("taskTable");

// Function to handle form submissions
function handleSubmission(event) {
    event.preventDefault();

    // Get form input values
    const taskName = document.getElementById('taskName').value;
    const taskDescription = document.getElementById('taskDescription').value;
    const taskDeadline = document.getElementById('taskDeadline').value;

    // Validate input fields
    if (!taskName || !taskDeadline) {
        alert('Task name and deadline are required!');
        return;
    }

    // Update the tasks array
    tasks.push({ name: taskName, description: taskDescription, deadline: taskDeadline });

    // Call the render function
    render();
}

// Function to render tasks in the table
function render() {
    taskTable.innerHTML = tasks.map(task => `
        <tr>
            <td>${task.name}</td>
            <td>${task.description}</td>
            <td>${task.deadline}</td>
            <td><button onclick="markTaskComplete(this)">Complete</button></td>
            <td><button onclick="removeTask(this)">Remove</button></td>
        </tr>
    `).join('');
}

// Function to initialize the table
function init() {
    taskTable.innerHTML = ''; // Clear the table
    tasks = []; // Reset the tasks array
    render(); // Call the render function
}

// Extra functions
function markTaskComplete(button) {
    const row = button.parentElement.parentElement;
    row.style.textDecoration = "line-through";
}

function removeTask(button) {
    const rowIndex = button.parentElement.parentElement.rowIndex;
    tasks.splice(rowIndex, 1);
    render();
}

// Event listener for form submission
taskForm.addEventListener('submit', handleSubmission);


init();

