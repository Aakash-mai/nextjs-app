"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { networks } from "../network";

export default function NetworkPage() {
    const { network } = useParams();
    const config = networks[network];

    const [history, setHistory] = useState([]);
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [loading, setLoading] = useState(false);

    // fetch history every 10s (your original logic)
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(`/api/${network}/dagRuns`);
                const json = await res.json();
                setHistory(json.history || []);
            } catch (err) {
                console.error("Error fetching history:", err);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, 10000);
        return () => clearInterval(interval);
    }, []);

    const handleSubmit = async () => {
        if (!config) return alert("Invalid network");
        setLoading(true);
        try {
            const res = await fetch('http://64.227.188.32:3002/transactions', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    functionSignature: "function profile(string memory _name, uint256 _age)",
                    args: [name, age],
                    rpcUrl: config.rpcUrl,
                    contractAddress: config.contractAddress,
                    chainId: config.chainId,
                }),
            });
            const data = await res.json();
            console.log("API Response:", data);
        } catch (err) {
            console.error("Transaction error:", err);
        }
        setLoading(false);
    };

    if (!config) {
        return <div style={{ padding: "2rem" }}>Unknown network: {network}</div>;
    }

    return (
        <div style={{ padding: "2rem", width: "100%", maxWidth: "600px" }}>
            <h1 className="text-2xl font-bold mb-4">{config.name} Network</h1>

            {/* Inputs + Button */}
            <div className="space-y-4 mb-6">
                <input
                    type="text"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border p-2 w-full"
                />
                <input
                    type="number"
                    placeholder="Enter age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="border p-2 w-full"
                />
                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    {loading ? "Submitting..." : "Submit"}
                </button>
            </div>

            {/* History list (same style as your original page.js) */}
            <h2 className="text-xl font-bold mb-4">Data from API</h2>
            <ul className="space-y-2">
                {history.map((item, idx) => (
                    <li
                        key={idx}
                        className="p-3 border rounded-lg shadow-sm bg-white flex justify-between"
                    >
                        <span style={{ color: "black" }}>
                            <strong>{item.name}</strong> (Age: {item.age})
                        </span>
                        <span className="text-sm text-gray-500">
                            {new Date(item.timestamp).toLocaleTimeString()}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
