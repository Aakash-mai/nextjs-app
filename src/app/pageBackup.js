"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/api/dagRuns");
      const json = await res.json();
      setHistory(json.history || []);
    };

    fetchData();
    const interval = setInterval(fetchData, 10000); // auto-refresh every 

    return () => clearInterval(interval);
  }, []);

  return (
   // <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <div style={{ padding: "2rem", width: "100%", maxWidth: "600px" }}>
        <h1 className="text-2xl font-bold mb-4">Data from API</h1>

        <ul className="space-y-2">
          {history.map((item, idx) => (
            <li
              key={idx}
              className="p-3 border rounded-lg shadow-sm bg-white flex justify-between"
            >
              <span style={{color: "black"}}>
                <strong>{item.name}</strong> (Age: {item.age})
              </span>
              <span className="text-sm text-gray-500">
                {new Date(item.timestamp).toLocaleTimeString()}
              </span>
            </li>
          ))}
        </ul>
      </div>
   // </div>
  );
}
