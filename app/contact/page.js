export const metadata = {
  title: "Contact Kultur",
  description: "Get in touch with the Kultur team.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white px-4 sm:px-6 py-16 sm:py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 sm:mb-6 transition-all">Contact Us</h1>
        <p className="text-base sm:text-lg text-gray-300 mb-8 sm:mb-10">
          Questions about tickets, merch, or events? Reach out to us.
        </p>

        <form className="bg-gray-900 p-6 sm:p-8 rounded-lg shadow-lg max-w-md mx-auto border border-gray-800">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full mb-4 p-3 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full mb-4 p-3 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            required
          />
          <textarea
            placeholder="Your Message"
            className="w-full mb-4 p-3 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            rows="4"
            required
          ></textarea>
          <button
            type="submit"
            className="w-full py-3 bg-white text-black font-bold uppercase rounded-md hover:bg-gray-300 transition-all"
          >
            Send Message
          </button>
        </form>

        <div className="mt-8 sm:mt-10 text-gray-400">
          Or find us on:  
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-3 sm:mt-4">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">TikTok</a>
            <a href="#" className="hover:text-white transition-colors">YouTube</a>
          </div>
        </div>
      </div>
    </main>
  );
}
