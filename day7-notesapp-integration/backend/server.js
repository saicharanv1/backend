require("dotenv").config();

const app = require("./src/app");

const port = process.env.port;

app.get("/", (req, res) => {
  res.send("hello");
});

app.listen(port, () => {
  console.log(`server running on port ${port}`);
});
