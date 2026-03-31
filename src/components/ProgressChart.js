// src/components/ProgressChart.jsx
import React, { useEffect, useState } from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function ProgressChart() {
  const [data, setData] = useState([]);
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;
    fetch(`http://localhost:8000/progress?userId=${user.id}`)
      .then(res => res.json())
      .then(rows => {
        // map to chart-friendly format (date label)
        const chartData = rows.map(r => ({ date: r.date, weight: r.weight }));
        setData(chartData);
      })
      .catch(err => console.error(err));
  }, []);

  if (!data.length) return <div className="text-muted">No progress data yet.</div>;

  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="weight" stroke="#8884d8" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
