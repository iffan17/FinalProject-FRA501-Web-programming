"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
  const [phone, setPhone] = useState("");
  const [claims, setClaims] = useState([]);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch() {
    setError("");
    setSearched(true);

    if (!phone) {
      setError("Please enter your phone number.");
      setClaims([]);
      return;
    }

    const { data, error } = await supabase
      .from("claims")
      .select(`
        id,
        total_co2,
        cus_phone,
        claimed_date,
        receipts (
          code
        )
      `)
      .eq("cus_phone", phone)
      .order("claimed_date", { ascending: false });

    if (error) {
      setError(error.message);
      setClaims([]);
      return;
    }

    setClaims(data);
  }

  const totalCarbon = claims.reduce(
    (sum, claim) => sum + Number(claim.total_co2),
    0
  );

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
            href="/claim"
            className="px-5 py-2 rounded-full bg-emerald-700 text-white font-semibold shadow-sm"
          >
            Claim
          </a>
        </div>
      </nav>

      <section className="px-8 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <div className="inline-block mb-5 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
              Personal Carbon Impact
            </div>

            <h1 className="text-5xl font-bold text-emerald-950 mb-4">
              View your claim history.
            </h1>

            <p className="text-lg text-gray-600 max-w-2xl">
              Enter the phone number used during your purchase to view your
              verified carbon impact claims.
            </p>
          </div>

          <div className="bg-white p-7 rounded-[2rem] shadow-xl border border-emerald-100 mb-8">
            <label className="block mb-2 font-semibold text-gray-700">
              Phone Number
            </label>

            <div className="flex flex-col md:flex-row gap-3">
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 0812345678"
                className="flex-1 border border-emerald-100 rounded-2xl p-4 text-gray-700 bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />

              <button
                onClick={handleSearch}
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-8 rounded-2xl"
              >
                View Impact
              </button>
            </div>

            {error && (
              <div className="mt-5 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl">
                {error}
              </div>
            )}
          </div>

          {searched && !error && (
            <>
              <div className="grid md:grid-cols-2 gap-5 mb-8">
                <div className="bg-white p-7 rounded-[2rem] shadow border border-emerald-100">
                  <p className="text-gray-500 mb-2">Total Claims</p>
                  <p className="text-4xl font-bold text-emerald-950">
                    {claims.length}
                  </p>
                </div>

                <div className="bg-emerald-700 p-7 rounded-[2rem] shadow text-white">
                  <p className="text-emerald-100 mb-2">Total Carbon Impact</p>
                  <p className="text-4xl font-bold">
                    {totalCarbon.toFixed(2)} kgCO₂e
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-[2rem] shadow-xl border border-emerald-100 overflow-hidden">
                <div className="p-6 border-b border-emerald-100">
                  <h2 className="text-2xl font-bold text-emerald-800">
                    Claim History
                  </h2>
                </div>

                <table className="w-full text-left">
                  <thead className="bg-emerald-50 text-emerald-800">
                    <tr>
                      <th className="p-4">Receipt Code</th>
                      <th className="p-4">Carbon Impact</th>
                      <th className="p-4">Claimed Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {claims.map((claim) => (
                      <tr key={claim.id} className="border-t border-emerald-50">
                        <td className="p-4 text-gray-700 font-semibold">
                          {claim.receipts?.code}
                        </td>
                        <td className="p-4 text-emerald-700 font-bold">
                          {Number(claim.total_co2).toFixed(2)} kgCO₂e
                        </td>
                        <td className="p-4 text-gray-600">
                          {new Date(claim.claimed_date).toLocaleString()}
                        </td>
                      </tr>
                    ))}

                    {claims.length === 0 && (
                      <tr>
                        <td colSpan="3" className="p-8 text-gray-500 text-center">
                          No claim history found for this phone number.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}