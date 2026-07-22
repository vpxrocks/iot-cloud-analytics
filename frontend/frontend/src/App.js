import React, { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      axios.get("https://iot-backend-vtmq.onrender.com/latest")
        .then(res => setData(res.data.reverse()));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const chartData = {
    labels: data.map(d => new Date(d.timestamp * 1000).toLocaleTimeString()),
    datasets: [
      {
        label: "Temperature",
        data: data.map(d => d.temperature),
        borderWidth: 2
      },
      {
        label: "AQI",
        data: data.map(d => d.aqi),
        borderWidth: 2
      }
    ]
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>IoT Environmental Dashboard</h2>
        <Line key={data.length} data={chartData} />

      <h3>Latest Alerts</h3>
      <ul>
        {data.slice(-5).map((d, i) => (
          <li key={i}>
            {d.alert} | Temp: {d.temperature} | AQI: {d.aqi}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;