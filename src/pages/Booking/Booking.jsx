import cover from '../../assets/booking/cover11.png';
import contactImg from '../../assets/booking/contact.png';
import room1 from '../../assets/booking/room1.png';
import room2 from '../../assets/booking/room2.png';
import room3 from '../../assets/booking/room3.png';
import { useEffect, useState } from 'react';
import { getHotels } from '../../services/hotelsService';
import { createBooking } from '../../services/bookingsService';
import Dialoguebox from '../../components/Dialoguebox/Dialoguebox';

export default function Booking() {
  const [hotels, setHotels] = useState([]);
  const [loadingHotels, setLoadingHotels] = useState(false);
  const [hotelsError, setHotelsError] = useState(null);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    type: '',
    room: '',
    checkInDate: '',
    checkOutDate: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });
  const [dialog, setDialog] = useState({ open: false, type: 'info', title: '', message: '' });

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        setLoadingHotels(true);
        const data = await getHotels();
        if (isMounted) setHotels(Array.isArray(data) ? data : []);
      } catch (e) {
        if (isMounted) setHotelsError(e?.message || 'Failed to load hotels');
      } finally {
        if (isMounted) setLoadingHotels(false);
      }
    })();
    return () => { isMounted = false; };
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.firstName?.trim()) next.firstName = 'First name is required';
    if (!form.lastName?.trim()) next.lastName = 'Last name is required';
    if (!form.email?.trim()) next.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!form.phoneNumber?.trim()) next.phoneNumber = 'Phone number is required';
    if (!form.type?.trim()) next.type = 'Type is required';
    if (!form.room?.trim()) next.room = 'Room is required';
    if (!form.checkInDate) next.checkInDate = 'Check-in date is required';
    if (!form.checkOutDate) next.checkOutDate = 'Check-out date is required';
    // Client-side date order check
    if (form.checkInDate && form.checkOutDate) {
      const inD = new Date(form.checkInDate);
      const outD = new Date(form.checkOutDate);
      if (!(outD > inD)) {
        next.checkOutDate = 'checkOutDate must be after checkInDate';
      }
    }
    if (!form.message?.trim()) next.message = 'Message is required';
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ type: '', message: '' });
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;
    try {
      setSubmitting(true);
      const payload = {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phoneNumber: form.phoneNumber,
        type: form.type,
        room: form.room,
        checkInDate: form.checkInDate ? new Date(form.checkInDate).toISOString() : '',
        checkOutDate: form.checkOutDate ? new Date(form.checkOutDate).toISOString() : '',
        message: form.message,
      };
      await createBooking(payload);
      setSubmitStatus({ type: 'success', message: 'Booking submitted successfully.' });
      setDialog({ open: true, type: 'success', title: 'Success', message: 'Booking submitted successfully.' });
      setForm({ firstName: '', lastName: '', email: '', phoneNumber: '', type: '', room: '', checkInDate: '', checkOutDate: '', message: '' });
    } catch (err) {
      // Build a user-friendly message from server validation errors if provided
      let msg = err?.message || 'Failed to submit booking.';
      const fieldErrors = err?.data?.errors || err?.errors || null;
      if (fieldErrors && typeof fieldErrors === 'object') {
        // Apply field errors to inline UI
        setErrors((prev) => ({ ...prev, ...fieldErrors }));
        // Build multi-line string for dialog
        const lines = Object.entries(fieldErrors).map(([k, v]) => `${k}: ${v}`);
        if (lines.length) msg = `Validation failed\n` + lines.join('\n');
      }
      setSubmitStatus({ type: 'error', message: msg });
      setDialog({ open: true, type: 'error', title: 'Error', message: msg });
    } finally {
      setSubmitting(false);
    }
  };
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
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">First Name</label>
                  <input name="firstName" value={form.firstName} onChange={onChange} type="text" placeholder="Ex: first name" className={`w-full rounded-md px-3 py-2 bg-accent text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 ${errors.firstName ? 'ring-red-400 border border-red-500' : 'focus:ring-primary/40'}`} />
                  {errors.firstName && <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Last Name</label>
                  <input name="lastName" value={form.lastName} onChange={onChange} type="text" placeholder="Ex: last name" className={`w-full rounded-md px-3 py-2 bg-accent text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 ${errors.lastName ? 'ring-red-400 border border-red-500' : 'focus:ring-primary/40'}`} />
                  {errors.lastName && <p className="mt-1 text-xs text-red-600">{errors.lastName}</p>}
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-1">Email</label>
                  <input name="email" value={form.email} onChange={onChange} type="email" placeholder="Ex: email@domain.com" className={`w-full rounded-md px-3 py-2 bg-accent text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 ${errors.email ? 'ring-red-400 border border-red-500' : 'focus:ring-primary/40'}`} />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Phone Number</label>
                  <input name="phoneNumber" value={form.phoneNumber} onChange={onChange} type="tel" placeholder="Ex: +1 987 654 3210" className={`w-full rounded-md px-3 py-2 bg-accent text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 ${errors.phoneNumber ? 'ring-red-400 border border-red-500' : 'focus:ring-primary/40'}`} />
                  {errors.phoneNumber && <p className="mt-1 text-xs text-red-600">{errors.phoneNumber}</p>}
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-1">Select Type</label>
                  <select name="type" value={form.type} onChange={onChange} className={`w-full rounded-md px-3 py-2 bg-accent text-gray-700 focus:outline-none focus:ring-2 ${errors.type ? 'ring-red-400 border border-red-500' : 'focus:ring-primary/40'}`}>
                    <option>Business</option>
                    <option>Leisure</option>
                    <option>Family</option>
                  </select>
                  {errors.type && <p className="mt-1 text-xs text-red-600">{errors.type}</p>}
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Select Room</label>
                  <select name="room" value={form.room} onChange={onChange} className={`w-full rounded-md px-3 py-2 bg-accent text-gray-700 focus:outline-none focus:ring-2 ${errors.room ? 'ring-red-400 border border-red-500' : 'focus:ring-primary/40'}`}>
                    <option>Single</option>
                    <option>Double</option>
                    <option>Suite</option>
                  </select>
                  {errors.room && <p className="mt-1 text-xs text-red-600">{errors.room}</p>}
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-1">Check In</label>
                  <input name="checkInDate" value={form.checkInDate} onChange={onChange} type="date" className={`w-full rounded-md px-3 py-2 bg-accent text-gray-700 focus:outline-none focus:ring-2 ${errors.checkInDate ? 'ring-red-400 border border-red-500' : 'focus:ring-primary/40'}`} />
                  {errors.checkInDate && <p className="mt-1 text-xs text-red-600">{errors.checkInDate}</p>}
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Check Out</label>
                  <input name="checkOutDate" value={form.checkOutDate} onChange={onChange} type="date" className={`w-full rounded-md px-3 py-2 bg-accent text-gray-700 focus:outline-none focus:ring-2 ${errors.checkOutDate ? 'ring-red-400 border border-red-500' : 'focus:ring-primary/40'}`} />
                  {errors.checkOutDate && <p className="mt-1 text-xs text-red-600">{errors.checkOutDate}</p>}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-600 mb-1">Message</label>
                  <textarea name="message" value={form.message} onChange={onChange} rows="5" placeholder="Write your message..." className={`w-full rounded-md px-3 py-2 bg-accent text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 ${errors.message ? 'ring-red-400 border border-red-500' : 'focus:ring-primary/40'}`}></textarea>
                  {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                </div>

                <div className="md:col-span-2">
                  <button type="submit" disabled={submitting} className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-md font-medium hover:opacity-90 disabled:opacity-70">
                    {submitting ? (
                      <>
                        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path></svg>
                        Processing...
                      </>
                    ) : (
                      <>
                        Book Appointment
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8"/></svg>
                      </>
                    )}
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
            {(loadingHotels ? [0,1,2] : hotels.slice(0, 3)).map((item, idx) => {
              const img = [room1, room2, room3][idx % 3];
              const roomType = loadingHotels ? 'Loading…' : (item.roomType || 'Room');
              const guests = loadingHotels ? '-' : (item.guests ?? '-');
              const beds = loadingHotels ? '-' : (item.beds ?? '-');
              const baths = loadingHotels ? '-' : (item.baths ?? '-');
              const price = loadingHotels ? '-' : (item.pricePerNight != null ? `$${item.pricePerNight}/Night` : '-');
              const desc = loadingHotels ? 'Please wait…' : (item.description || '');
              return (
                <div key={idx} className="bg-white/5 rounded-xl overflow-hidden shadow-sm">
                  <div className="relative">
                    <img src={img} alt={roomType} className="w-full h-56 object-cover" />
                    <span className="absolute top-3 left-3 bg-primary text-white text-[11px] font-medium px-2 py-1 rounded">{price}</span>
                  </div>
                  <div className="bg-white p-5">
                    <h4 className="text-lg md:text-xl font-semibold text-black">{roomType}</h4>
                    <div className="mt-3 flex items-center gap-4 text-primary">
                      <span className="inline-flex items-center gap-1 text-xs">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-3.33 0-10 1.67-10 5v1h20v-1c0-3.33-6.67-5-10-5"/></svg>
                        {guests}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M2 10h20v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Zm3-4h14a3 3 0 0 1 3 3v1H2V9a3 3 0 0 1 3-3Z"/></svg>
                        {beds}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M7 3a2 2 0 0 0-2 2v4h14V5a2 2 0 0 0-2-2Zm12 8H5a2 2 0 0 0-2 2v6h18v-6a2 2 0 0 0-2-2Z"/></svg>
                        {baths}
                      </span>
                    </div>
                    <p className="mt-3 text-xs text-gray-600">{desc}</p>
                    <button type="button" className="mt-4 inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-md font-medium hover:opacity-90">
                      Read More
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8"/></svg>
                    </button>
                  </div>
                </div>
              );
            })}
            {(!loadingHotels && hotelsError) && (
              <div className="col-span-full text-center text-sm text-red-600 bg-white/60 rounded p-3">
                Failed to load rooms: {hotelsError}
              </div>
            )}
          </div>
        </div>
      </section>
      <Dialoguebox
        open={dialog.open}
        type={dialog.type}
        title={dialog.title}
        message={dialog.message}
        onClose={() => setDialog((d) => ({ ...d, open: false }))}
      />
    </main>
  );
}
