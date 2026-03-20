import React, { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [results, setResults] = useState([]);

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:5000/analyze", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setResults(data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>AI Procurement Risk Detector</h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handleUpload}>
        Analyze
      </button>

      <table border="1" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Project ID</th>
            <th>Contractor</th>
            <th>Bid Amount</th>
            <th>Avg Cost</th>
            <th>Risk</th>
          </tr>
        </thead>
        <tbody>
          {results.map((row, index) => (
            <tr key={index}
                style={{
                  backgroundColor:
                    row.risk_flag === "High Risk" ? "#ffcccc" : "white",
                }}
              >
              <td>{row.project_id}</td>
              <td>{row.contractor}</td>
              <td>{row.bid_amount}</td>
              <td>{row.avg_cost}</td>
              <td>{row.risk_flag}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;