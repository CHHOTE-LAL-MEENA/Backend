const express = require("express");
const router = express.Router();

// MIDDLEWARES
const auth = function (req, res, next) {
  console.log("I am inside the authentication middleware.");
  //dummy user for my help
  req.user = { userId: 1, role: "admin" };
  if (req.user) {
    next();
  } else {
    res.json({
      success: false,
      message: "Not a valid user!",
    });
  }
};

const isStudent = function (req, res, next) {
  console.log("I am inside the student middleware");
  if (req.user.role === "student") {
    next();
  } else {
    res.json({
      success: false,
      message: "Access Denied, This route is only for students.",
    });
  }
};

const isAdmin = function (req, res, next) {
  console.log("I am inside the admin middleware");
  if (req.user.role === "admin") {
    next();
  } else {
    res.json({
      success: false,
      message: "Access Denied, This route is only for admins.",
    });
  }
};

// ROUTES

router.get("/student", auth, isStudent, (req, res) => {
  console.log("I am inside student page.");
  res.send("Student specific page.");
});

router.get("/admin", auth, isAdmin, (req, res) => {
  console.log("I am inside admin page.");
  res.send("Admin specific page.");
});

module.exports = router;
