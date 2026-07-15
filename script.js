// ACADEMIC PLANNER LOGIC (Arrays, Functions, DOM Manipulation)
let tasks = JSON.parse(localStorage.getItem("academicTasks")) || [];

function saveTasks() {
    localStorage.setItem("academicTasks", JSON.stringify(tasks));
}

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskValue = taskInput.value.trim();

    if (!taskValue) {
        alert("Please type a task before adding.");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskValue,
        isCompleted: false
    };

    tasks.push(newTask);
    taskInput.value = "";
    saveTasks();
    displayTasks();
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const listItem = document.createElement("li");
        if (task.isCompleted) {
            listItem.classList.add("completed-task");
        }

        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.text;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeBtn = document.createElement("button");
        completeBtn.type = "button";
        completeBtn.className = "btn btn-secondary";
        completeBtn.textContent = task.isCompleted ? "Undo" : "Done";
        completeBtn.addEventListener("click", () => {
            task.isCompleted = !task.isCompleted;
            saveTasks();
            displayTasks();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn btn-danger";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            displayTasks();
        });

        actions.appendChild(completeBtn);
        actions.appendChild(deleteBtn);
        listItem.appendChild(taskText);
        listItem.appendChild(actions);
        taskList.appendChild(listItem);
    });
}

// Display tasks on page load if we are on the planner page
if (document.getElementById("taskList")) {
    displayTasks();
}

// FORM VALIDATION LOGIC (Event handling, Form validation)
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let hasError = false;

        document.getElementById("nameError").innerText = "";
        document.getElementById("emailError").innerText = "";
        document.getElementById("phoneError").innerText = "";
        document.getElementById("msgError").innerText = "";

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name) {
            document.getElementById("nameError").innerText = "Name is required.";
            hasError = true;
        }

        if (!message) {
            document.getElementById("msgError").innerText = "Message is required.";
            hasError = true;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            document.getElementById("emailError").innerText = "Enter a valid email address.";
            hasError = true;
        }

        const phoneRegex = /^[0-9]+$/;
        if (!phoneRegex.test(phone)) {
            document.getElementById("phoneError").innerText = "Phone number must contain only numbers.";
            hasError = true;
        }

        if (!hasError) {
            let successMsg = document.getElementById("successMsg");
            if (!successMsg) {
                successMsg = document.createElement("div");
                successMsg.id = "successMsg";
                successMsg.className = "success-msg";
                contactForm.appendChild(successMsg);
            }
            successMsg.innerText = "Form submitted successfully! Thank you.";
            successMsg.style.display = "block";
            
            setTimeout(() => {
                successMsg.style.display = "none";
            }, 4000);

            contactForm.reset();
        }
    });
}