const express = require("express");
const app = express();
const dotenv = require("dotenv");
const connectDB = require("./db");
const router = require("./route");

dotenv.config();
const PORT = process.env.PORT;

connectDB();
app.use(express.json());

app.get("/", (req, res) => {
  console.log("This is Root route of the site.");
  res.send("Hi, I'm Chhote Lal Meena");
});

app.use("/api", router);

app.listen(PORT, () => {
  console.log("Server listening on port: ", PORT);
});
