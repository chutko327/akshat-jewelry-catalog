export default function Home() {
  return (
    <main className="bg-[#F7F3EE] min-h-screen text-[#2B2B2B]">

      <section className="h-screen flex items-center justify-center text-center px-6">
        <div>
          <h1 className="text-6xl font-serif mb-4">
            Akshat Jewelry
          </h1>

          <p className="text-lg mb-8">
            Timeless luxury jewelry for modern elegance
          </p>

          <button className="border px-6 py-3 rounded-full hover:bg-black hover:text-white transition">
            View Collection
          </button>
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 p-10">

  <div className="bg-white p-4 rounded-2xl">
    <img
      src="/images/ring1.jpg"
      className="w-full rounded-xl"
    />

    <h3 className="mt-4 text-sm">
      Diamond Ring
    </h3>

    <p className="text-[#C8A97E]">
      ₹24,000
    </p>
  </div>

</section>

    </main>
  );
}