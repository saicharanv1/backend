const express = require("express");

const app = express();

app.use(express.json());

let port = 3000;

let users = [];

app.get("/", (req, res) => {
  res.send(users);
});

app.post("/create", (req, res) => {
  let body = req.body;
  users.push(body);
  res.send("User Saved Successfully");
});

app.delete("/delete/:id", (req, res) => {
  let { id } = req.params;
  let userData = users.filter((val) => val.id !== id);
  users = userData;
  res.send("User Deleted Successfully");
});

app.put("/update/:id", (req, res) => {
  let { id } = req.params;
  let updatedUser = users.map((user) =>
    user.id === id ? { id, name: "piyush", age: 90 } : user,
  );
  res.send(updatedUser);
});

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
