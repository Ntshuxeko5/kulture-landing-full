export const metadata = {
  title: "About Kultur",
  description: "Kultur is an independent home for premium car culture, events, and clothing.",
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-black text-white px-4 sm:px-6 py-16 sm:py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 sm:mb-6 transition-all">About Kultur</h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed mb-8 sm:mb-12">
          Kultur is more than a brand — it's a movement. Rooted in <span className="font-semibold">stance car culture, music, and lifestyle</span>, 
          we exist for the dreamers, the builders, and the creatives who live timelessly.  
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Our Story</h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            Born from underground car meets and music nights, Kultur began as a way to unite 
            people who live for more than the 9–5. It's for those who tune, build, and cruise 
            — while the soundtrack of life is blasting.  
          </p>
          <p className="text-gray-400 leading-relaxed">
            What started as a gathering has grown into a <span className="font-semibold">timeless clothing and lifestyle brand</span> that celebrates 
            individuality, freedom, and passion. Every drop and every event is about living loud, 
            standing out, and repping Kultur.  
          </p>
        </div>

        <div className="order-1 md:order-2 mb-6 md:mb-0">
          <img 
            src="/about-cars.jpg" 
            alt="Stance car culture" 
            className="rounded-lg shadow-lg border border-gray-800 w-full h-auto transition-transform hover:scale-[1.02] duration-500"
          />
        </div>
      </div>

      <div className="mt-16 sm:mt-20 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">What We Stand For</h2>
        <ul className="text-gray-300 space-y-2 sm:space-y-3 max-w-2xl mx-auto">
          <li>🚗 Stance & Car Culture — builds, rides, and late-night runs.</li>
          <li>🎶 Music — the soundtrack that fuels every meet and drop.</li>
          <li>👕 Lifestyle — timeless clothing that reps the movement.</li>
          <li>🔥 Community — connecting creators, drivers, and dreamers.</li>
        </ul>
      </div>

      <div className="mt-16 sm:mt-20 text-center">
        <a
          href="/events"
          className="px-6 sm:px-8 py-3 sm:py-4 rounded-full border-2 border-white font-bold uppercase hover:bg-white hover:text-black transition-all inline-block"
        >
          Explore Events
        </a>
      </div>
    </main>
  );
}
