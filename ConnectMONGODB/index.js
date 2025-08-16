const express = require("express");
const app = express();
const connectDB = require("./db");
const dotenv = require("dotenv");
const users = require("./users");

dotenv.config();
app.use(express.json());
connectDB();

app.use("/api", users);

app.get("/", (req, res) => {
  console.log("this is route handler.");
  res.send("Hello World!");
});

app.listen(process.env.PORT, (req, res) => {
  console.log("Server listning on port: ", process.env.PORT);
});
