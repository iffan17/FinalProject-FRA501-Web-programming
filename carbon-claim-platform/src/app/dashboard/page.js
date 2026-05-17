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
    <main className="min-h-screen p-8 bg-green-50">
      <div className="max-w-4xl mx-auto">
        <nav className="mb-6 flex gap-4">
          <a href="/" className="text-green-700 underline">Home</a>
          <a href="/claim" className="text-green-700 underline">Claim</a>
        </nav>

        <h1 className="text-3xl font-bold text-green-700 mb-6">
          My Carbon Dashboard
        </h1>

        <div className="bg-white p-6 rounded-xl shadow mb-8">
          <label className="block mb-2 font-medium text-gray-700">
            Phone Number
          </label>

          <div className="flex gap-3">
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              className="flex-1 border rounded-lg p-3 text-gray-700"
            />

            <button
              onClick={handleSearch}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 rounded-lg"
            >
              View
            </button>
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg">
              {error}
            </div>
          )}
        </div>

        {searched && !error && (
          <>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-white p-6 rounded-xl shadow">
                <p className="text-gray-500">Total Claims</p>
                <p className="text-3xl font-bold text-gray-800">
                  {claims.length}
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow">
                <p className="text-gray-500">Total Carbon Impact</p>
                <p className="text-3xl font-bold text-green-700">
                  {totalCarbon.toFixed(2)} kgCO₂e
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-green-600 text-white">
                  <tr>
                    <th className="p-3">Receipt Code</th>
                    <th className="p-3">Carbon Impact</th>
                    <th className="p-3">Claimed Date</th>
                  </tr>
                </thead>

                <tbody>
                  {claims.map((claim) => (
                    <tr key={claim.id} className="border-b">
                      <td className="p-3 text-gray-700">
                        {claim.receipts?.code}
                      </td>
                      <td className="p-3 text-green-700 font-semibold">
                        {Number(claim.total_co2).toFixed(2)} kgCO₂e
                      </td>
                      <td className="p-3 text-gray-700">
                        {new Date(claim.claimed_date).toLocaleString()}
                      </td>
                    </tr>
                  ))}

                  {claims.length === 0 && (
                    <tr>
                      <td colSpan="3" className="p-4 text-gray-500 text-center">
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
    </main>
  );
}