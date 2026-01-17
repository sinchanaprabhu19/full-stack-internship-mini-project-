// Simple backend file for Full Stack Internship Project

const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Student Management System Backend Running");
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});
