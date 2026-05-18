import { supabase } from "@/lib/supabase";
export default async function HomePage() {
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .order("p_id", { ascending: true });
  return (
    <main className="min-h-screen bg-[#F3F8EF] text-gray-900">
      <nav className="w-full px-8 py-6 flex items-center justify-between">
        <div className="text-2xl font-bold text-emerald-800">GreenCart</div>

        <div className="flex gap-3">
          <a href="/claim" className="px-5 py-2 rounded-full bg-white text-emerald-700 font-semibold shadow-sm">
            Claim
          </a>
          <a href="/dashboard" className="px-5 py-2 rounded-full bg-emerald-700 text-white font-semibold shadow-sm">
            Dashboard
          </a>
        </div>
      </nav>

      <section className="px-8 pt-12 pb-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block mb-5 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
              Sustainable Product Impact Platform
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-emerald-950 mb-6">
              Turn every green purchase into measurable carbon impact.
            </h1>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              GreenCart allows customers to claim carbon reduction impact from eligible products using receipt verification and predefined product carbon values.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="/claim" className="px-7 py-4 rounded-2xl bg-emerald-700 text-white font-bold shadow-lg">
                Start Claiming
              </a>
              <a href="/dashboard" className="px-7 py-4 rounded-2xl bg-white text-emerald-700 font-bold shadow">
                View My Impact
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 rounded-full bg-lime-200 opacity-60" />
            <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-full bg-emerald-200 opacity-60" />

            <div className="relative bg-white rounded-[2rem] shadow-xl p-8 border border-emerald-100">
              <div className="mb-8">
                <p className="text-gray-500 mb-2">Total Customer Carbon Impact</p>
                <h2 className="text-5xl font-bold text-emerald-700">1,284 kgCO₂e</h2>
                <p className="text-gray-500 mt-2">
                  Claimed collectively by GreenCart customers
                </p>
              </div>

              <div className="max-h-72 overflow-y-auto space-y-4 pr-2 mb-8">
                {products?.map((product) => (
                  <div
                    key={product.p_id}
                    className="flex items-center justify-between p-4 rounded-2xl bg-emerald-50"
                  >
                    <div>
                      <p className="font-bold text-gray-800">{product.name}</p>
                      <p className="text-sm text-gray-500">
                        = {Number(product.impact_co2).toFixed(2)} kgCO₂e reduction / unit
                      </p>
                    </div>

                    <button className="bg-emerald-700 text-white px-4 py-2 rounded-xl">
                      Buy Now
                    </button>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-emerald-700 text-white">
                Sustainable purchases contribute directly to measurable carbon reduction.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 pb-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="bg-white p-7 rounded-3xl shadow-sm border border-emerald-100">
            <h3 className="text-xl font-bold text-emerald-800 mb-3">Fixed Product Impact</h3>
            <p className="text-gray-600">
              Each eligible product has a predefined carbon reduction value.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl shadow-sm border border-emerald-100">
            <h3 className="text-xl font-bold text-emerald-800 mb-3">Receipt Verification</h3>
            <p className="text-gray-600">
              Claims are validated using receipt code and customer phone number.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl shadow-sm border border-emerald-100">
            <h3 className="text-xl font-bold text-emerald-800 mb-3">Personal Dashboard</h3>
            <p className="text-gray-600">
              Customers can view their own claim history and total carbon impact.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}