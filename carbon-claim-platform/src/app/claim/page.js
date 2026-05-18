"use client";

import { useState } from "react";

export default function ClaimPage() {
  const [receiptCode, setReceiptCode] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleClaim() {
    setLoading(true);
    setError("");
    setResult(null);

    const res = await fetch("/api/claim", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ receiptCode, phone }),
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
    <main className="min-h-screen bg-[#F3F8EF] text-gray-900">
      <nav className="w-full px-8 py-6 flex items-center justify-between">
        <a href="/" className="text-2xl font-bold text-emerald-800">
          GreenCart
        </a>

        <div className="flex gap-3">
          <a
            href="/"
            className="px-5 py-2 rounded-full bg-white text-emerald-700 font-semibold shadow-sm"
          >
            Home
          </a>
          <a
            href="/dashboard"
            className="px-5 py-2 rounded-full bg-emerald-700 text-white font-semibold shadow-sm"
          >
            Dashboard
          </a>
        </div>
      </nav>

      <section className="px-8 py-12">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-block mb-5 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
              Receipt-Based Carbon Claim
            </div>

            <h1 className="text-5xl font-bold text-emerald-950 mb-6 leading-tight">
              Claim your carbon impact from eligible purchases.
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed">
              Enter your receipt code and phone number to verify your purchase.
              If the receipt is valid, GreenCart will calculate your carbon
              reduction impact automatically using predefined product values.
            </p>
          </div>

          <div className="bg-white rounded-[2rem] shadow-xl p-8 border border-emerald-100">
            <h2 className="text-2xl font-bold text-emerald-800 mb-6">
              Claim Carbon Impact
            </h2>

            <div className="mb-5">
              <label className="block mb-2 font-semibold text-gray-700">
                Receipt Code
              </label>
              <input
                type="text"
                value={receiptCode}
                onChange={(e) => setReceiptCode(e.target.value)}
                placeholder="e.g. RCP001"
                className="w-full border border-emerald-100 rounded-2xl p-4 text-gray-700 bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="mb-6">
              <label className="block mb-2 font-semibold text-gray-700">
                Phone Number
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 0812345678"
                className="w-full border border-emerald-100 rounded-2xl p-4 text-gray-700 bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button
              onClick={handleClaim}
              disabled={loading}
              className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-300 text-white font-bold py-4 rounded-2xl shadow-lg"
            >
              {loading ? "Claiming..." : "Claim Carbon Impact"}
            </button>

            {error && (
              <div className="mt-5 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl">
                {error}
              </div>
            )}

            {result && (
              <div className="mt-5 p-5 bg-emerald-50 border border-emerald-200 rounded-2xl">
                <p className="font-bold text-emerald-800 text-lg">
                  Claim successful
                </p>
                <p className="text-gray-700 mt-2">
                  Total Carbon Impact:
                  <span className="font-bold text-emerald-700">
                    {" "}
                    {Number(result.totalCo2).toFixed(2)} kgCO₂e
                  </span>
                </p>

                <a
                  href="/dashboard"
                  className="inline-block mt-4 bg-white text-emerald-700 font-bold px-5 py-3 rounded-xl shadow-sm"
                >
                  View My Dashboard
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}