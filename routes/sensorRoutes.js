const express = require("express");
const {
  createSensorData,
  getLatestSensorData,
} = require("../controllers/sensorController");

const router = express.Router();

// POST /api/sensor
router.post("/", createSensorData);

// GET /api/sensor/latest
router.get("/latest", getLatestSensorData);

module.exports = router;