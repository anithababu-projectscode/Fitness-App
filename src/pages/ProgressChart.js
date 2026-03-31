// src/components/ProgressChart.jsx
import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

const ProgressChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Example: get saved sessions from localStorage
    const savedSessions = JSON.parse(localStorage.getItem("savedSessions") || "[]");
    const chartData = savedSessions.map((s, index) => ({
      name: `Session ${index + 1}`,
      exercisesCompleted: s.exercisesCompleted || 0
    }));
    setData(chartData);
  }, []);

  return (
    <div style={{ width: "100%", height: 300 }}>
      <h5 className="mb-3">Workout Progress</h5>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="exercisesCompleted" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressChart;
