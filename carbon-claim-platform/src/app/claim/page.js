"use client";

import { useState } from "react";

export default function ClaimPage() {
    const [receiptCode, setReceiptCode] = useState("");
    const [phone, setPhone] = useState("");
    // state for handling API response
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    // function to handle claim submission
    async function handleClaim() {
    setLoading(true);
    setError("");
    setResult(null);

        const res = await fetch("/api/claim", {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify({
            receiptCode,
            phone,
            }),
        });

        const data = await res.json();

        if (!data.success) {
            setError(data.message);
        } else {
            setResult(data);
        }

        setLoading(false);
        }

    return (
        <main className="min-h-screen p-8 flex flex-col items-center justify-center">
        <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
            <h1 className="text-3xl font-bold mb-6 text-center text-green-600">
            Carbon Claim
            </h1>

            <div className="mb-4">
            <label className="block mb-2 font-medium text-gray-700">
                Receipt Code
            </label>

            <input
                type="text"
                value={receiptCode}
                onChange={(e) => setReceiptCode(e.target.value)}
                placeholder="Enter receipt code"
                className="w-full border rounded-lg p-3 text-gray-700"
            />
            </div>

            <div className="mb-6">
            <label className="block mb-2 font-medium text-gray-700">
                Phone Number
            </label>

            <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter phone number"
                className="w-full border rounded-lg p-3 text-gray-700"
            />
            </div>

            <button
            onClick={handleClaim}
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg"
            >
            {loading ? "Claiming..." : "Claim Carbon Impact"}
            </button>

            {error && (
            <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg">
                {error}
            </div>
            )}

            {result && (
            <div className="mt-4 p-4 bg-green-100 text-green-800 rounded-lg">
                <p className="font-bold">Claim successful</p>
                <p>Total Carbon Impact: {result.totalCo2} kgCO₂e</p>
            </div>
            )}
            
        </div>
        </main>
    );
}