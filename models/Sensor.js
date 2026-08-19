const mongoose = require("mongoose");

const sensorSchema = new mongoose.Schema(
  {
    temperature: {
      type: Number,
      required: true,
    },
    humidity: {
      type: Number,
      required: true,
    },
    waterLevel: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    source: {
      type: String,
      default: "mock",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Sensor", sensorSchema);