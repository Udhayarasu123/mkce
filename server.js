const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Uthay",
    database: "student_db"
});


// Check Database
db.connect((err) => {

    if (err) {
        console.log("Database connection failed");
    } else {
        console.log("MySQL Connected");
    }

});


// ADD STUDENT
app.post("/students", (req, res) => {

    const { name, email, course } = req.body;

    const sql =
        "INSERT INTO students (name, email, course) VALUES (?, ?, ?)";

    db.query(sql, [name, email, course], (err, result) => {

        if (err) {
            res.status(500).send("Error");
        } else {
            res.send("Student Added Successfully");
        }

    });

});


// GET STUDENTS
app.get("/students", (req, res) => {

    db.query("SELECT * FROM students", (err, result) => {

        if (err) {
            res.status(500).send("Error");
        } else {
            res.json(result);
        }

    });

});


app.listen(3000, () => {

    console.log("Server running at http://localhost:3000");

});