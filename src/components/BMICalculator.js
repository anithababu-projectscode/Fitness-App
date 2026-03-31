// src/components/BMICalculator.jsx
import React, { useState } from "react";

export default function BMICalculator() {
  const [height, setHeight] = useState(""); // cm
  const [weight, setWeight] = useState(""); // kg
  const [bmi, setBMI] = useState(null);
  const [category, setCategory] = useState("");

  const calculate = (e) => {
    e.preventDefault();
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (!h || !w) return;
    const val = +(w / (h * h)).toFixed(1);
    setBMI(val);
    let cat = "";
    if (val < 18.5) cat = "Underweight";
    else if (val < 25) cat = "Normal";
    else if (val < 30) cat = "Overweight";
    else cat = "Obese";
    setCategory(cat);
  };

  return (
    <div>
      <form onSubmit={calculate}>
        <div className="mb-2">
          <input type="number" className="form-control" placeholder="Height (cm)" value={height} onChange={e => setHeight(e.target.value)} />
        </div>
        <div className="mb-2">
          <input type="number" className="form-control" placeholder="Weight (kg)" value={weight} onChange={e => setWeight(e.target.value)} />
        </div>
        <button className="btn btn-primary mb-2" type="submit">Calculate BMI</button>
      </form>

      {bmi && (
        <div>
          <h4>Your BMI: {bmi}</h4>
          <div className="badge bg-secondary">{category}</div>
        </div>
      )}
    </div>
  );
}
