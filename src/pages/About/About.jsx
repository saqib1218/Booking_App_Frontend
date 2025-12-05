import cover from '../../assets/abouts/cover11.png';
import fireImg from '../../assets/abouts/fire.png';
import bridgeImg from '../../assets/abouts/bridge.png';
import restaurantImg from '../../assets/abouts/restaurent.png';
import beachImg from '../../assets/abouts/Beach.png';
import homeImg from '../../assets/abouts/home.png';
import employeeImg from '../../assets/abouts/employe.png';
import { useEffect, useState } from 'react';
import { getStaff } from '../../services/staffService';

export default function About() {
  const [staff, setStaff] = useState([]);
  const [loadingStaff, setLoadingStaff] = useState(false);
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoadingStaff(true);
        const data = await getStaff();
        if (mounted) setStaff(Array.isArray(data) ? data : []);
      } finally {
        if (mounted) setLoadingStaff(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);
  return (
    <main className="bg-white min-h-screen">
      <section className="relative w-full">
        <div className="relative h-64 md:h-80 lg:h-96">
          <img src={cover} alt="About cover" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 h-full flex flex-col items-start justify-center text-white px-4 md:px-8 text-left max-w-6xl mx-auto w-full">
            <h1 className="text-4xl md:text-5xl font-semibold">About Us</h1>
            <p className="mt-2 text-sm md:text-base text-accent">Home <span className="mx-1">&gt;</span> About Us</p>
          </div>
        </div>
      </section>
      
    

      

      
      
     

      <section className="w-full bg-accent">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-block bg-white text-primary text-xs font-medium tracking-wide px-3 py-1 rounded">LUXURY HOTEL</span>

            <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-black leading-snug">
              We Provide Outdoor Activities To All Visitors
            </h2>

            <p className="mt-4 text-sm md:text-base text-gray-600 max-w-3xl">
              There are many variations of passangers of loreum ispum available, but the majority have suffered lateration in some form , by injected humor, or randomized words which don't look even.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-14 h-14 text-black fill-current">
                  <path d="M4 6c0-1.1.9-2 2-2h12a2 2 0 1 1 0 4H6a2 2 0 0 1-2-2zm0 6c2 1 4 1 6 0s4-1 6 0 4 1 6 0v4c-2 1-4 1-6 0s-4-1-6 0-4 1-6 0v-4z"/>
                </svg>
                <div>
                  <p className="text-lg md:text-xl font-semibold text-black">The Best Swimming Pool</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-14 h-14 text-black fill-current">
                  <path d="M5 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm14 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM9 9h6l2-3h2l-2.5 3.5A4 4 0 0 0 14 11h-4l-3-4H5l3 5-1.5 2H4"/>
                </svg>
                <div>
                  <p className="text-lg md:text-xl font-semibold text-black">The Best Stationary Bike</p>
                </div>
              </div>
            </div>

            <ul className="mt-8 space-y-3">
              <li className="flex items-center gap-3 text-sm text-gray-600 leading-snug">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/15 border border-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 text-primary fill-current"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                </span>
                <span>It is along factor that a reader will be distrascted by the readable .</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600 leading-snug">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/15 border border-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 text-primary fill-current"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                </span>
                <span>The Loreum ipsm is simply dummy.</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600 leading-snug">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/15 border border-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 text-primary fill-current"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                </span>
                <span>There are many valuable things also herer</span>
              </li>
            </ul>

            <button className="mt-8 inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-md font-medium hover:opacity-90">
              Discover More
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8"/></svg>
            </button>
          </div>

          <div className="relative h-72 md:h-96 lg:h-[28rem]">
            <img src={fireImg} alt="Fire" className="absolute top-0 left-1/2 -translate-x-1/2 w-44 md:w-64 lg:w-80 rounded shadow-md z-10" />
            <img src={bridgeImg} alt="Bridge" className="absolute bottom-1  w-24 md:w-32 lg:w-40 rounded shadow-lg z-20" />
            <img src={restaurantImg} alt="Restaurant" className="absolute bottom-5 left-0 md:left-24 w-32 md:w-34 lg:w-34 rounded shadow-md z-20" />
          </div>
        </div>
      </section>

      <section className="w-full bg-primary">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-white">
            <div className="flex flex-col items-center md:items-start">
              <div className="relative inline-flex items-center leading-none">
                <span className="text-5xl md:text-6xl font-extrabold text-primary">
                  <span>305</span>
                  <span className="ml-1">+</span>
                </span>
                <span className="absolute inset-0 text-5xl md:text-6xl font-extrabold text-transparent" style={{ WebkitTextStroke: '1px #ffffff' }}>
                  <span>305</span>
                  <span className="ml-1">+</span>
                </span>
              </div>
              <div className="mt-2 text-[10px] uppercase tracking-wide opacity-95">Luxury Rooms</div>
            </div>
            <div className="hidden md:block h-12 border-l-2 border-dotted border-white/70" />

            <div className="flex flex-col items-center md:items-start">
              <div className="relative inline-flex items-center leading-none">
                <span className="text-5xl md:text-6xl font-extrabold text-primary">
                  <span>650</span>
                  <span className="ml-1">+</span>
                </span>
                <span className="absolute inset-0 text-5xl md:text-6xl font-extrabold text-transparent" style={{ WebkitTextStroke: '1px #ffffff' }}>
                  <span>650</span>
                  <span className="ml-1">+</span>
                </span>
              </div>
              <div className="mt-2 text-[10px] uppercase tracking-wide opacity-95">Regular Guests</div>
            </div>
            <div className="hidden md:block h-12 border-l-2 border-dotted border-white/70" />

            <div className="flex flex-col items-center md:items-start">
              <div className="relative inline-flex items-center leading-none">
                <span className="text-5xl md:text-6xl font-extrabold text-primary">
                  <span>80</span>
                  <span className="ml-1">+</span>
                </span>
                <span className="absolute inset-0 text-5xl md:text-6xl font-extrabold text-transparent" style={{ WebkitTextStroke: '1px #ffffff' }}>
                  <span>80</span>
                  <span className="ml-1">+</span>
                </span>
              </div>
              <div className="mt-2 text-[10px] uppercase tracking-wide opacity-95">Team Member</div>
            </div>
            <div className="hidden md:block h-12 border-l-2 border-dotted border-white/70" />

            <div className="flex flex-col items-center md:items-start">
              <div className="relative inline-flex items-center leading-none">
                <span className="text-5xl md:text-6xl font-extrabold text-primary">
                  <span>75</span>
                  <span className="ml-1">+</span>
                </span>
                <span className="absolute inset-0 text-5xl md:text-6xl font-extrabold text-transparent" style={{ WebkitTextStroke: '1px #ffffff' }}>
                  <span>75</span>
                  <span className="ml-1">+</span>
                </span>
              </div>
              <div className="mt-2 text-[10px] uppercase tracking-wide opacity-95">Beaches</div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block bg-white text-primary text-xs font-medium tracking-wide px-3 py-1 rounded border border-primary/20">OUR SKILLS</span>
            </div>
            <h3 className="mt-4 text-3xl md:text-4xl font-semibold text-black leading-snug">Why Choose For Us?</h3>
            <p className="mt-4 text-sm md:text-base text-gray-600 max-w-3xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. 
              Etiam porta sem malesuada magna mollis euismod. Cras justo odio, dapibus ac facilisis in, egestas eget quam.
            </p>

            <div className="mt-8 space-y-5">
              <div>
                <div className="flex items-center justify-between text-sm font-medium">
                  <span className="text-primary">Services</span>
                  <span className="text-primary">95%</span>
                </div>
                <div className="mt-2 h-2 rounded bg-accent">
                  <div className="h-full rounded bg-primary" style={{ width: '95%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm font-medium">
                  <span className="text-primary">Chef Master</span>
                  <span className="text-primary">85%</span>
                </div>
                <div className="mt-2 h-2 rounded bg-accent">
                  <div className="h-full rounded bg-primary" style={{ width: '85%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm font-medium">
                  <span className="text-primary">Design</span>
                  <span className="text-primary">76%</span>
                </div>
                <div className="mt-2 h-2 rounded bg-accent">
                  <div className="h-full rounded bg-primary" style={{ width: '76%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm font-medium">
                  <span className="text-primary">IT Solution</span>
                  <span className="text-primary">98%</span>
                </div>
                <div className="mt-2 h-2 rounded bg-accent">
                  <div className="h-full rounded bg-primary" style={{ width: '98%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-72 md:h-96 lg:h-[28rem]">
            <img src={beachImg} alt="Beach" className="absolute inset-0 h-full w-auto max-w-full left-1/2 -translate-x-1/2 object-cover rounded-xl shadow-md ring-2 ring-white" />
            <img src={homeImg} alt="Home" className="absolute bottom-4 left-4 w-28 md:w-36 lg:w-40 rounded-lg shadow-md" />
          </div>
        </div>
      </section>

      
      <section className="w-full bg-primary relative">
        <div className="max-w-6xl mx-auto px-4 md:px-8 min-h-[32rem] md:min-h-[40rem] pt-12 md:pt-16 pb-8 text-center">
          <span className="inline-block bg-white text-primary text-xs font-medium tracking-wide px-3 py-1 rounded">AMAZING EXPERINCE</span>
          <h3 className="mt-4 text-3xl md:text-4xl font-semibold text-white leading-tight">
            Relax And Enjoy
            <br className="hidden sm:block" />
            With Our Hotel & Resort
          </h3>
          <div className="sr-only">Play video below</div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <button type="button" aria-label="Play Video" className="group relative inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-white text-white hover:bg-white/10 transition">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6 fill-current">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </section>
      <section className="w-full bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
          <div className="text-center">
            <span className="inline-block bg-white text-primary text-xs font-medium tracking-wide px-3 py-1 rounded border border-primary/20">FIXLAND STAFF</span>
            <h3 className="mt-4 text-3xl md:text-4xl font-semibold text-black">Expert Staff Persons</h3>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <img src={employeeImg} alt="Micheal Dean" className="w-full h-64 object-cover" />
              <div className="p-4">
                <h4 className="text-lg md:text-xl font-semibold text-black">{loadingStaff ? 'Loading…' : (staff[0]?.name || 'Staff Member')}</h4>
                <div className="mt-2 flex items-center gap-2">
                  <span className="inline-block h-0.5 w-10 bg-primary"></span>
                  <span className="text-xs uppercase tracking-wide text-primary">{loadingStaff ? '—' : (staff[0]?.designation || 'Designation')}</span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <img src={employeeImg} alt="Arnold Taylor" className="w-full h-64 object-cover" />
              <div className="p-4">
                <h4 className="text-lg md:text-xl font-semibold text-black">{loadingStaff ? 'Loading…' : (staff[1]?.name || 'Staff Member')}</h4>
                <div className="mt-2 flex items-center gap-2">
                  <span className="inline-block h-0.5 w-10 bg-primary"></span>
                  <span className="text-xs uppercase tracking-wide text-primary">{loadingStaff ? '—' : (staff[1]?.designation || 'Designation')}</span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <img src={employeeImg} alt="Michel Robert" className="w-full h-64 object-cover" />
              <div className="p-4">
                <h4 className="text-lg md:text-xl font-semibold text-black">{loadingStaff ? 'Loading…' : (staff[2]?.name || 'Staff Member')}</h4>
                <div className="mt-2 flex items-center gap-2">
                  <span className="inline-block h-0.5 w-10 bg-primary"></span>
                  <span className="text-xs uppercase tracking-wide text-primary">{loadingStaff ? '—' : (staff[2]?.designation || 'Designation')}</span>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <img src={employeeImg} alt="Robert John" className="w-full h-64 object-cover" />
              <div className="p-4">
                <h4 className="text-lg md:text-xl font-semibold text-black">{loadingStaff ? 'Loading…' : (staff[3]?.name || 'Staff Member')}</h4>
                <div className="mt-2 flex items-center gap-2">
                  <span className="inline-block h-0.5 w-10 bg-primary"></span>
                  <span className="text-xs uppercase tracking-wide text-primary">{loadingStaff ? '—' : (staff[3]?.designation || 'Designation')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-accent">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 text-center">
          <span className="inline-block bg-white text-primary text-xs font-medium tracking-wide px-3 py-1 rounded">OUR CLIENTS</span>
          <h3 className="mt-4 text-3xl md:text-4xl font-semibold text-black leading-tight">
            We Have More Than 150+
            <br className="hidden sm:block" />
            Global Clients
          </h3>
          <p className="mt-3 text-sm text-gray-600 max-w-3xl mx-auto leading-relaxed">
            The Figma file provided is a PNG, so exporting vector icons directly isn’t possible.
            <br className="hidden sm:block" />
            If you’d like, I can add similar free icons as placeholders now and replace them later when SVGs are available.
          </p>
        </div>
      </section>
    </main>
  );
}
