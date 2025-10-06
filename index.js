const express = require("express");

const app = express();

const PORT = 3000;

const USER = require("./DATA/Users.json");

app.get("/users", (req, res) => {
  res.send(USER);
});

app.get("/users/:len", (req, res) => {
  const { len } = res.params;

  res.send(USER.slice(len));
});

app.listen(PORT, () => {
  console.log("Server is running on PORT: ", PORT);
});
