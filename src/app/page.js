"use client";

import Link from "next/link";
import { networks } from "./network";

export default function Home() {
    return (
        <div style={{ padding: "2rem", width: "100%", maxWidth: "600px" }}>
            <h1 className="text-2xl font-bold mb-4">Choose a Testnet</h1>
            <ul className="space-y-2">
                {Object.entries(networks).map(([key, net]) => (
                    <li key={key}>
                        <Link
                            href={`/${key}`}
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
