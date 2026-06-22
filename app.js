import { getStudentsAPI, addStudentAPI } from "./api.js";

let localStudent = [];

const studForm = document.getElementById("studentForm");
const studTableBody = document.getElementById("studentTableBody");

const renderTable = (students) => {
    if (typeof students === "string") {
        try {
            students = JSON.parse(students);
        } catch (error) {
            console.error("Failed to parse students JSON:", error);
            students = [];
        }
    }

    studTableBody.innerHTML = "";

    if (!Array.isArray(students) || students.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 4;
        cell.textContent = "No student records found.";
        row.appendChild(cell);
        studTableBody.appendChild(row);
        return;
    }
    else {
        students.forEach((student, index) => {
            if (!student) return;

            const row = document.createElement("tr");

            const indexCell = document.createElement("td");
            indexCell.textContent = index + 1;
            row.appendChild(indexCell);

            const firstCell = document.createElement("td");
            firstCell.textContent = student.firstName;
            row.appendChild(firstCell);

            const lastCell = document.createElement("td");
            lastCell.textContent = student.lastName;
            row.appendChild(lastCell);

            const emailCell = document.createElement("td");
            emailCell.textContent = student.email;
            row.appendChild(emailCell);

            studTableBody.appendChild(row);
        });
    }
};

studForm.addEventListener("submit", (event) => {
    event.preventDefault();

    try {
                                                           //First letter to uppercase    //Prevent SQL injection
        const fName = document.getElementById("firstName").value[0].toUpperCase().trim().replace(/[^a-zA-Z0-9]/g, '') + document.getElementById("firstName").value.slice(1).trim().replace(/[^a-zA-Z0-9]/g, '')
        const lName = document.getElementById("lastName").value[0].toUpperCase().trim().replace(/[^a-zA-Z0-9]/g, '') + document.getElementById("lastName").value.slice(1).trim().replace(/[^a-zA-Z0-9]/g, '')
        const email = document.getElementById("email").value.trim().replace(/[^a-zA-Z0-9@.]/g, '')

        const studentData = {
            firstName: fName,
            lastName: lName,
            email: email,
        };

        if (!studentData.firstName || !studentData.lastName || !studentData.email) {
            alert("Please fill out all input fields!");
            return;
        }

        addStudentAPI(studentData);
        renderTable(localStudent);
        studForm.reset();
    }
    catch (error)
    {
        console.log("Error: ", error)
    }
});

const initApp = () => {
    try{
        localStudent = getStudentsAPI();
        renderTable(localStudent);
    }
    catch(error)
    {
        console.log("Unable to load: ", error)
    }    
};

initApp();