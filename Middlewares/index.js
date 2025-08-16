const express = require("express");
const app = express();
const port = 3000;

// LOADING INBUILT MIDDLEWARE
app.use(express.json());

// MIDDLEWARES --> Login, Auth, Validation

/*const loginMiddleware = function (req, res, next) {
  console.log("Login ker rha hu h.");
  next();
};
const authMiddleware = function (req, res, next) {
  console.log("Authenticate ker rha hu h.");
  next();
};
const validateMiddleware = function (req, res, next) {
  console.log("Validate ker rha hu h.");
//   res.send("seedha hi chalo validation se.")
  next();
};

app.use(loginMiddleware);
app.use(authMiddleware);
app.use(validateMiddleware);
*/

// app.get("/", (req, res) => {
//   console.log("main router handler hu.");
//   console.log(req.body);
//   res.send("Hello World!");
// });
const route = require("./route");

app.use("/api", route);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
