const express = require("express");

const { health } = require("../controllers/health.controller");
const {readiness} = require("../controllers/health.controller")

const router = express.Router();

router.get("/", health);
router.get("/ready",readiness)

module.exports = router;