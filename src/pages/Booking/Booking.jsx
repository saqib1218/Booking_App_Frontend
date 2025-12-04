import cover from '../../assets/booking/cover11.png';

export default function Booking() {
  return (
    <main className="bg-white min-h-screen">
      <section className="relative w-full">
        <div className="relative h-64 md:h-80 lg:h-96">
          <img src={cover} alt="Booking cover" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 h-full flex flex-col items-start justify-center text-white px-4 md:px-8 text-left max-w-6xl mx-auto w-full">
            <h1 className="text-4xl md:text-5xl font-semibold">Booking</h1>
            <p className="mt-2 text-sm md:text-base text-accent">Home <span className="mx-1">&gt;</span> Booking</p>
          </div>
        </div>
      </section>

      <section className="w-full bg-accent">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
          <div className="text-center">
            <span className="inline-block bg-white text-primary text-xs font-medium tracking-wide px-3 py-1 rounded">STAY WITH US</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-black">Make An Appointment</h2>
          </div>

          <div className="mt-8 bg-white rounded-xl shadow-sm p-6 md:p-8">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-600 mb-1">First Name</label>
                <input type="text" placeholder="Ex: first name" className="w-full rounded-md px-3 py-2 bg-accent text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/40" />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Last Name</label>
                <input type="text" placeholder="Ex: last name" className="w-full rounded-md px-3 py-2 bg-accent text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/40" />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Email</label>
                <input type="email" placeholder="Ex: email@domain.com" className="w-full rounded-md px-3 py-2 bg-accent text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/40" />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Phone Number</label>
                <input type="tel" placeholder="Ex: +1 987 654 3210" className="w-full rounded-md px-3 py-2 bg-accent text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/40" />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Select Type</label>
                <select className="w-full rounded-md px-3 py-2 bg-accent text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/40">
                  <option>Business</option>
                  <option>Leisure</option>
                  <option>Family</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Select Room</label>
                <select className="w-full rounded-md px-3 py-2 bg-accent text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/40">
                  <option>Single</option>
                  <option>Double</option>
                  <option>Suite</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Check In</label>
                <input type="date" className="w-full rounded-md px-3 py-2 bg-accent text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/40" />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Check Out</label>
                <input type="date" className="w-full rounded-md px-3 py-2 bg-accent text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/40" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm text-gray-600 mb-1">Message</label>
                <textarea rows="5" placeholder="Write your message..." className="w-full rounded-md px-3 py-2 bg-accent text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/40"></textarea>
              </div>

              <div className="md:col-span-2">
                <button type="button" className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-md font-medium hover:opacity-90">
                  Book Appointment
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8"/></svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
