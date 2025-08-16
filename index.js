const express = require("express");

const app = express();
const port = 3000;

const userRoute = require("./routes/user");
app.use("/users", userRoute);

const birdsRoute = require("./routes/birds");
app.use("/birds", birdsRoute);

// app.get("/", (req, res) => {
//   res.send("This is GET request.");
// });

// app.post("/post", (req, res) => {
//   res.send("This is POST request.");
// });
// app.put("/put", (req, res) => {
//   res.send("This is PUT request.");
// });
// app.delete("/delete", (req, res) => {
//   res.send("This is DELETE request.");
// });

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
