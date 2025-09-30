"use client";

import { useState } from "react";

type Currency = {
  name: string;
  code: string;
  rate: number;
};

const sampleRates: Currency[] = [
  { name: "US Dollar", code: "USD", rate: 1 },
  { name: "Euro", code: "EUR", rate: 0.93 },
  { name: "British Pound", code: "GBP", rate: 0.81 },
  { name: "Japanese Yen", code: "JPY", rate: 146.12 },
  { name: "Canadian Dollar", code: "CAD", rate: 1.35 },
];

export default function DollarPage() {
  const [rates, setRates] = useState<Currency[]>(sampleRates);

  const randomize = () => {
    setRates(rates.map(r => ({
      ...r,
      rate: +(r.rate * (0.95 + Math.random()*0.1)).toFixed(2)
    })));
  };

  return (
    <main className="container">
      <header>
        <h1>Ali Ahmad Finance</h1>
        <p>Live Dollar & Currency Rates (Demo)</p>
      </header>

      <div className="cards">
        {rates.map(r => (
          <div key={r.code} className="card">
            <h2>{r.code}</h2>
            <p>{r.name}</p>
            <p style={{fontWeight:700,fontSize:"1.4rem"}}>{r.rate}</p>
            <button onClick={randomize}>Refresh</button>
          </div>
        ))}
      </div>
    </main>
  );
}
