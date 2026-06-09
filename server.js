const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.static("."));

// API (database replacement)
app.get("/projects", (req, res) => {
    const data = fs.readFileSync("projects.json", "utf-8");
    res.json(JSON.parse(data));
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});