import { useState } from 'react'
import { TypeAnimation } from 'react-type-animation';
import './App.css'

interface FormData {
  pregnancies: number | "";
  glucose: number | "";
  bloodPressure: number | "";
  skinThickness: number | "";
  insulin: number | "";
  bmi: number | "";
  diabetesPedigreeFunction: number | "";
  age: number | "";
}

function App() {
  const [formData, setFormData] = useState<FormData>({
    pregnancies: "",
    glucose: "",
    bloodPressure: "",
    skinThickness: "",
    insulin: "",
    bmi: "",
    diabetesPedigreeFunction: "",
    age: ""
  });

  const [result, setResult] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value === "" ? "" : Number(value)
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await fetch('http://localhost:5000/predict', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();
    setResult(data.prediction);
  };

  return (
    <div style={{ maxWidth: 500, margin: "50px auto", fontFamily: "Inter" }}>
      <h2>🩺 DiaPredict</h2>

      <TypeAnimation
        sequence={[
          "Predict Diabetes Risk",
          1000,
          "Early Detection is Key",
          1000,
        ]}
        wrapper="h2"
        cursor={true}
        repeat={Infinity}
      />

      <form onSubmit={handleSubmit}>
        {Object.keys(formData).map((key) => (
          <input
            key={key}
            type="number"
            name={key}
            placeholder={key.replace("_", " ")}
            value={formData[key as keyof FormData]}
            onChange={handleChange}
            required
            style={{ width: "100%", marginBottom: 10 }}
          />
        ))}

        <button type="submit">Predict</button>
      </form>

      {result && <h3>Result: {result}</h3>}
    </div>
  )
}

export default App
