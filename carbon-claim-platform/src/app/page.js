export default function HomePage() {
  return (
    <main className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-8">
      <div className="max-w-3xl text-center">
        <h1 className="text-5xl font-bold text-green-700 mb-6">
          GreenCart Carbon Claim Platform
        </h1>

        <p className="text-lg text-gray-700 mb-8">
          Track and claim the environmental impact of sustainable products
          through a simple carbon reduction claim system.
        </p>

        <div className="flex gap-4 justify-center">
          <a
            href="/claim"
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl"
          >
            Claim Carbon Impact
          </a>

          <a
            href="/dashboard"
            className="bg-white border border-green-600 text-green-700 font-semibold px-6 py-3 rounded-xl"
          >
            View Dashboard
          </a>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-4">
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-green-700 mb-2">
              Sustainable Products
            </h2>

            <p className="text-gray-600">
              Products with predefined carbon reduction impact.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-green-700 mb-2">
              Receipt Validation
            </h2>

            <p className="text-gray-600">
              Verify purchases using receipt code and phone number.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-green-700 mb-2">
              Carbon Dashboard
            </h2>

            <p className="text-gray-600">
              Monitor carbon reduction claim history and impact summary.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}