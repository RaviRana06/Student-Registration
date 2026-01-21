// ================================
// STUDENT MANAGEMENT LOGIC
// ================================

// Load students from LocalStorage
let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

// Initial render
displayStudents(students);

// SEARCH FEATURE (SAFE)
document.getElementById("searchInput").addEventListener("input", function () {
    const keyword = this.value.toLowerCase();
    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(keyword)
    );
    displayStudents(filteredStudents);
});

// FORM SUBMIT
document.getElementById("studentForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value.trim();

    let isValid = true;
    document.getElementById("nameError").innerText = "";
    document.getElementById("ageError").innerText = "";

    if (name.length < 3) {
        document.getElementById("nameError").innerText =
            "Name must be at least 3 characters";
        isValid = false;
    }

    if (age === "" || age < 5 || age > 100) {
        document.getElementById("ageError").innerText =
            "Age must be between 5 and 100";
        isValid = false;
    }

    if (!isValid) return;

    if (editIndex === null) {
        students.push({ name, age });
    } else {
        students[editIndex] = { name, age };
        editIndex = null;
        document.getElementById("submitBtn").innerText = "Add Student";
    }

    localStorage.setItem("students", JSON.stringify(students));
    this.reset();
    displayStudents(students);
});

// DISPLAY STUDENTS (SAFE FOR SEARCH)
function displayStudents(data) {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    if (data.length === 0) {
        table.innerHTML = `<tr><td colspan="3">No students found</td></tr>`;
        return;
    }

    data.forEach(student => {
        const realIndex = students.indexOf(student);

        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>
                    <button onclick="editStudent(${realIndex})">Edit</button>
                    <button onclick="deleteStudent(${realIndex})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// EDIT
function editStudent(index) {
    document.getElementById("name").value = students[index].name;
    document.getElementById("age").value = students[index].age;
    editIndex = index;
    document.getElementById("submitBtn").innerText = "Update Student";
}

// DELETE
function deleteStudent(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents(students);
}

// ================================
// DARK MODE
// ================================

const toggleBtn = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    toggleBtn.innerText = "☀ Light Mode";
}

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        toggleBtn.innerText = "☀ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        toggleBtn.innerText = "🌙 Dark Mode";
    }
});

// ================================
// MINI AI CHAT BOT
// ================================

function sendMessage() {
    const input = document.getElementById("userInput");
    const message = input.value.trim();
    if (message === "") return;

    const chatBody = document.getElementById("chatBody");

    chatBody.innerHTML += `<div class="user">${message}</div>`;

    let reply = "🤖 I can help you understand this project.";

    const msg = message.toLowerCase();

    if (msg.includes("project")) {
        reply = "This is a Student Management System with CRUD, Search, Dark Mode and Responsive UI.";
    } else if (msg.includes("tech")) {
        reply = "Technologies used: HTML, CSS, JavaScript and LocalStorage.";
    } else if (msg.includes("dark")) {
        reply = "This project supports Dark and Light mode using JavaScript.";
    } else if (msg.includes("resume")) {
        reply = "Yes! This project is perfect to include in your resume.";
    }

    setTimeout(() => {
        chatBody.innerHTML += `<div class="bot">${reply}</div>`;
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 400);

    input.value = "";
}

// this function are be the call the API : 

// Make sure students is declared globall:

// Load students from API
function loadFromAPI() {
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not OK");
            }
            return response.json();
        })
        .then(data => {

            // Clear old data
            students = [];

            // Convert API users to students
            data.forEach(user => {
                students.push({
                    name: user.name,
                    age: Math.floor(Math.random() * 40) + 18
                });
            });

            // Save to localStorage
            localStorage.setItem("students", JSON.stringify(students));

            // Display students
            displayStudents();
        })
        .catch(error => {
            alert("Failed to load data from API");
            console.error("API Error:", error);
        });
}

// Confirm JS is loaded
console.log("script.js loaded successfully");
