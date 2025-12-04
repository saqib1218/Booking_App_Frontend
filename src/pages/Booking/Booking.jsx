import cover from '../../assets/booking/cover11.png';
import contactImg from '../../assets/booking/contact.png';
import room1 from '../../assets/booking/room1.png';
import room2 from '../../assets/booking/room2.png';
import room3 from '../../assets/booking/room3.png';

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

          <div className="mt-8 grid grid-cols-1 md:grid-cols-10 gap-8 items-stretch">
            <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 h-full md:col-span-7">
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

            <div className="bg-primary text-white rounded-xl p-4 md:p-5 flex flex-col gap-1 w-full h-auto justify-start md:col-span-3 self-start items-center text-center">
              <img src={contactImg} alt="Contact" className="w-full h-32 md:h-40 object-cover rounded-md" />
              <p className="text-xl md:text-2xl font-semibold leading-snug">(+1) 987 654 3210</p>
              <p className="text-sm text-accent leading-snug">Mon - Fri : 7:00 am - 09:00 pm</p>
              <p className="text-sm text-accent leading-snug">24/7 Service Available</p>
              <div className="pt-1">
                <button type="button" className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-md font-semibold">
                  Call Us Now
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-primary">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
          <div className="text-center">
            <span className="inline-block bg-white text-primary text-xs font-medium tracking-wide px-3 py-1 rounded">OUR BEST ROOMS</span>
            <h3 className="mt-4 text-3xl md:text-4xl font-semibold text-white">Luxury Rooms and Resorts</h3>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {img: room1, price: '$800/Night', title: 'Deluxe Rooms'},
              {img: room2, price: '$800/Night', title: 'Deluxe Rooms'},
              {img: room3, price: '$800/Night', title: 'Deluxe Rooms'},
            ].map((card, idx) => (
              <div key={idx} className="bg-white/5 rounded-xl overflow-hidden shadow-sm">
                <div className="relative">
                  <img src={card.img} alt={card.title} className="w-full h-56 object-cover" />
                  <span className="absolute top-3 left-3 bg-primary text-white text-[11px] font-medium px-2 py-1 rounded">{card.price}</span>
                </div>
                <div className="bg-white p-5">
                  <h4 className="text-lg md:text-xl font-semibold text-black">{card.title}</h4>
                  <div className="mt-3 flex items-center gap-4 text-primary">
                    <span className="inline-flex items-center gap-1 text-xs">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-3.33 0-10 1.67-10 5v1h20v-1c0-3.33-6.67-5-10-5"/></svg>
                      2
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M2 10h20v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Zm3-4h14a3 3 0 0 1 3 3v1H2V9a3 3 0 0 1 3-3Z"/></svg>
                      2
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M7 3a2 2 0 0 0-2 2v4h14V5a2 2 0 0 0-2-2Zm12 8H5a2 2 0 0 0-2 2v6h18v-6a2 2 0 0 0-2-2Z"/></svg>
                      1
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-gray-600">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                  <button type="button" className="mt-4 inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-md font-medium hover:opacity-90">
                    Read More
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8"/></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
