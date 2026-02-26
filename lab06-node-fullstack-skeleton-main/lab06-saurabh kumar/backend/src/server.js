const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) =>
  res.send("Lab 06: Backend running and GitHub push successful")
);

app.get("/about", (req, res) => {
  res.send("Name: Rudraksh Mehra | Enrollment: CS-2341243 | Section: 3CSE12");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
