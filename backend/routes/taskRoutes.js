const express = require("express");
const router = express.Router();

// Placeholder task routes
router.get("/", (req, res) => res.send("Fetch tasks endpoint"));
router.post("/", (req, res) => res.send("Create task endpoint"));

module.exports = router;
