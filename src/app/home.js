"use client";

import Link from "next/link";

export default function Home() {
    const networks = [
        { name: "Amoy", path: "/amoy" },
        { name: "Sepolia", path: "/sepolia" },
    ];

    return (
        <div style={{ padding: "2rem" }}>
            <h1 className="text-2xl font-bold mb-4">Choose a Testnet</h1>
            <ul className="space-y-2">
                {networks.map((net) => (
                    <li key={net.name}>
                        <Link
                            href={net.path}
                            className="text-blue-600 underline hover:text-blue-800"
                        >
                            {net.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
