const express = require("express");
const app = express();
app.use(express.json());

const users = [];

app.post("/users", (req, res) => {
  const { email } = req.body;
  const emailexisted = users.some((user) => user.email === email);

  if (emailexisted) {
    res.status(404).send("email is already existed");
  }
  users.push(req.body);
  res.end("Added successfuly");
});

app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);
  const data = req.body;

  if (data.name) user.name = data.name;
  if (data.age) user.age = data.age;
  if (data.email) user.email = data.email;
  if (!user) {
    res.status(404).send("not found");
  }
  res.end("User updated successfuly");
});

app.get("/users/getbyname", (req, res) => {
  const { name } = req.query.name;
  const user = users.find((user) => user.name === name);

  if (!user) {
    res.status(404).send("not found");
  }
  res.send(user);
});

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);

  if (!user) {
    res.status(404).send("user not found");
  }
  res.send(user);
});
app.get("/users", (req, res) => {
  res.send(users);
});

app.listen(22, () => {
  console.log("Server is running on port 5000");
});
