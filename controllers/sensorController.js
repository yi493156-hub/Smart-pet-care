const Sensor = require("../models/Sensor");

// Save new sensor data
const createSensorData = async (req, res) => {
  try {
    const { temperature, humidity, waterLevel, source } = req.body;

    if (
      temperature === undefined ||
      humidity === undefined ||
      waterLevel === undefined
    ) {
      return res.status(400).json({
        message: "temperature, humidity and waterLevel are required",
      });
    }

    const sensorData = new Sensor({
      temperature,
      humidity,
      waterLevel,
      source: source || "mock",
    });

    await sensorData.save();

    return res.status(201).json(sensorData);
  } catch (error) {
    console.error("Sensor data error:", error.message);
    return res.status(500).json({
      message: "Server error while saving sensor data",
    });
  }
};

// Get latest sensor data
const getLatestSensorData = async (req, res) => {
  try {
    const latestData = await Sensor.findOne().sort({ createdAt: -1 });

    if (!latestData) {
      return res.status(404).json({
        message: "No sensor data found",
      });
    }

    return res.json(latestData);
  } catch (error) {
    console.error("Get sensor data error:", error.message);
    return res.status(500).json({
      message: "Server error while fetching sensor data",
    });
  }
};

module.exports = {
  createSensorData,
  getLatestSensorData,
};

