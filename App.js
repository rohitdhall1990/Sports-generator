import React, { useState } from "react";

export default function App() {
  const [trait, setTrait] = useState("");
  const [result, setResult] = useState(null);

  const ATHLETES = [
    { name: "Lionel Messi", trait: "humble", image: "https://upload.wikimedia.org/wikipedia/commons/8/89/Lionel_Messi_20180626.jpg" },
    { name: "Serena Williams", trait: "powerful", image: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Serena_Williams_2013_US_Open2.jpg" },
    { name: "Rishabh Pant", trait: "fearless", image: "https://upload.wikimedia.org/wikipedia/commons/3/3f/Rishabh_Pant_2021.jpg" },
    { name: "Novak Djokovic", trait: "disciplined", image: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Novak_Djokovic_2019.jpg" },
    { name: "Patrick Mahomes", trait: "creative", image: "https://upload.wikimedia.org/wikipedia/commons/2/27/Patrick_Mahomes_%28cropped%29.JPG" },
    { name: "PV Sindhu", trait: "determined", image: "https://upload.wikimedia.org/wikipedia/commons/7/7a/PV_Sindhu_Rio_2016.jpg" },
    { name: "Neeraj Chopra", trait: "focused", image: "https://upload.wikimedia.org/wikipedia/commons/2/2b/Neeraj_Chopra_Tokyo_2020.jpg" }
  ];

  const handleGenerate = () => {
    const match = ATHLETES.find(a => trait.toLowerCase().includes(a.trait));
    setResult(match || { name: "Unknown", image: "https://via.placeholder.com/200" });
  };

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center", padding: "2rem" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Sports Personality Generator</h1>
      <input
        type="text"
        placeholder="Enter one characteristic..."
        value={trait}
        onChange={(e) => setTrait(e.target.value)}
        style={{ padding: "0.5rem", width: "250px", textAlign: "center", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <div>
        <button
          onClick={handleGenerate}
          style={{ marginTop: "1rem", padding: "0.5rem 1rem", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}
        >
          Generate
        </button>
      </div>
      {result && (
        <div style={{ marginTop: "2rem" }}>
          <img src={result.image} alt={result.name} style={{ width: "150px", height: "150px", borderRadius: "50%", objectFit: "cover" }} />
          <p style={{ fontSize: "1.25rem", fontWeight: "bold", marginTop: "0.75rem" }}>{result.name}</p>
        </div>
      )}
    </div>
  );
}
