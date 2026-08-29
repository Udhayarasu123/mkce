const API = "http://localhost:3000/students";


// ADD STUDENT
function addStudent() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;


    fetch(API, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: name,
            email: email,
            course: course
        })

    })

    .then(response => response.text())

    .then(data => {

        alert(data);

        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("course").value = "";

        loadStudents();

    });

}


// GET STUDENTS
function loadStudents() {

    fetch(API)

        .then(response => response.json())

        .then(data => {

            let output = "";

            data.forEach(student => {

                output += `
                    <tr>
                        <td>${student.id}</td>
                        <td>${student.name}</td>
                        <td>${student.email}</td>
                        <td>${student.course}</td>
                    </tr>
                `;

            });

            document.getElementById("studentList").innerHTML = output;

        });

}


loadStudents();