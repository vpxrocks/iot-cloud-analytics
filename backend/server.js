const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
const mongoose = require("mongoose");

// MongoDB connection
mongoose.connect(process.env.MONGO_URI);
// Schema

const SensorSchema = new mongoose.Schema({
    temperature: Number,
    humidity: Number,
    aqi: Number,
    location: String,
    timestamp: Number,
    alert: String
});

const Sensor = mongoose.model("Sensor", SensorSchema);

// 🔹 Analytics (Rule-Based)
function analyze(data) {
    if (data.aqi > 200) return "CRITICAL POLLUTION";
    if (data.temperature > 40) return "HIGH TEMP";
    return "NORMAL";
}

// 🔹 API to receive data
app.post("/data", async (req, res) => {
    const data = req.body;

    const alert = analyze(data);

    const newData = new Sensor({ ...data, alert });
    await newData.save();

    res.json({ message: "Stored", alert });
});

// 🔹 Get latest data
app.get("/latest", async (req, res) => {
    const data = await Sensor.find().sort({ timestamp: -1 }).limit(20);
    res.json(data);
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});