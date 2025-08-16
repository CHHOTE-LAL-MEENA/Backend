const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("This is GET request.");
});

router.post("/post", (req, res) => {
  res.send("This is POST request.");
});
router.put("/put", (req, res) => {
  res.send("This is PUT request.");
});
router.delete("/delete", (req, res) => {
  res.send("This is DELETE request.");
});

module.exports = router;
