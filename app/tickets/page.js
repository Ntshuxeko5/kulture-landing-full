export const metadata = {
  title: "Kultur Tickets",
  description: "Pre-order tickets for the Kultur launch event.",
};

export default function TicketsPage() {
  return (
    <main className="min-h-screen bg-black text-white px-4 sm:px-6 py-16 sm:py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 sm:mb-6 transition-all">Pre-Order Tickets</h1>
        <p className="text-base sm:text-lg text-gray-300 mb-8">
          Secure your spot for the official <span className="font-semibold">Kultur Launch Meet</span>.  
          Limited tickets available — reserve now and join us November 1, 2025.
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
          
          <div className="mb-4">
            <label className="block text-left text-sm mb-2">Ticket Type</label>
            <select className="w-full p-3 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-white/50 transition-all">
              <option value="">Select Ticket Type</option>
              <option value="general">General — R150</option>
              <option value="vip">VIP — R350</option>
            </select>
          </div>
          
          <div className="mb-6">
            <label className="block text-left text-sm mb-2">Number of Tickets</label>
            <input 
              type="number" 
              min="1" 
              max="10" 
              defaultValue="1" 
              className="w-full p-3 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            />
          </div>
          
          <button
            type="submit"
            className="w-full py-3 bg-white text-black font-bold uppercase rounded-md hover:bg-gray-300 transition-all"
          >
            Reserve Now
          </button>
        </form>

        <p className="mt-6 text-sm text-gray-400">
          Payment links will be emailed once pre-order is confirmed.
        </p>
      </div>
    </main>
  );
}
