import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [homeOpen, setHomeOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="w-full shadow-md">
      <div className="w-full bg-primary text-white text-sm py-2">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
          <div className="hidden md:flex items-center gap-3">
            <span className="inline-block w-1.5 h-1.5 bg-yellow-400 rounded-full" />
            <p>7523 Sabina Hawk, 115 District Ink, USA</p>
            <span className="inline-block w-1.5 h-1.5 bg-yellow-400 rounded-full" />
            <p>info@examplemail.com</p>
            <span className="inline-block w-1.5 h-1.5 bg-yellow-400 rounded-full" />
            <p>(+1) 987 654 3210</p>
          </div>
          <div className="flex items-center gap-3">
            <a href="#" className="p-1 hover:opacity-80" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.988H8.078V12h2.36v-1.977c0-2.332 1.393-3.621 3.524-3.621 1.021 0 2.09.183 2.09.183v2.297h-1.177c-1.16 0-1.52.72-1.52 1.459V12h2.586l-.413 2.89h-2.173v6.988C18.343 21.128 22 16.991 22 12z"/>
              </svg>
            </a>
            <a href="#" className="p-1 hover:opacity-80" aria-label="X">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                <path d="M4 3h3l4.6 6.6L16.9 3H20l-6.5 8.5L20 21h-3l-5-6.9L6.9 21H4l6.9-9.3L4 3z"/>
              </svg>
            </a>
            <a href="#" className="p-1 hover:opacity-80" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                <path d="M7 2h10c2.76 0 5 2.24 5 5v10c0 2.76-2.24 5-5 5H7c-2.76 0-5-2.24-5-5V7c0-2.76 2.24-5 5-5zm5 5a5 5 0 1 0 .001 10.001A5 5 0 0 0 12 7zm6-1.25a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z"/>
              </svg>
            </a>
            <a href="#" className="p-1 hover:opacity-80" aria-label="Behance">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M14.5 7h5v1.5h-5V7zM2 7.5h5.9c2.1 0 3.3.9 3.3 2.5 0 1-.6 1.7-1.6 2 .9.2 1.7 1 1.7 2.1 0 1.7-1.3 2.7-3.5 2.7H2V7.5zm3 3.1h3c.9 0 1.3-.3 1.3-.9 0-.6-.4-.9-1.3-.9H5v1.8zm0 4.1h3.2c1 0 1.6-.3 1.6-1s-.6-1-1.6-1H5v2zm8.4-1.8c0-2.1 1.4-3.6 3.6-3.6 1.9 0 3.3 1.2 3.5 2.9h-2.3c-.1-.7-.6-1.1-1.2-1.1-.8 0-1.3.7-1.3 1.8 0 1.1.5 1.8 1.3 1.8.7 0 1.1-.4 1.2-1.1h2.3c-.2 1.8-1.6 2.9-3.5 2.9-2.2 0-3.6-1.5-3.6-3.6z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="w-full bg-secondary text-white relative">
        <div className="absolute top-0 [bottom:-8px] left-0 w-72 bg-white z-10"></div>
        <div className="absolute top-0 [bottom:-8px] left-72 w-8 bg-white z-10 [clip-path:polygon(0_0,100%_0,30%_100%,0_100%)]"></div>
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 relative z-20">
          <div className="flex items-center gap-2 text-black pl-3">
            <div className="w-8 h-8 bg-black"></div>
            <h1 className="text-2xl font-bold">Fixyland</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <div className="relative">
              <button onClick={() => setHomeOpen(v => !v)} className="flex items-center gap-1 hover:text-yellow-400">
                <span>Home</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={`w-4 h-4 transition-transform ${homeOpen ? 'rotate-180' : ''}`}>
                  <path fill="currentColor" d="M7 10l5 5 5-5H7z"/>
                </svg>
              </button>
              {homeOpen && (
                <div className="absolute left-0 mt-2 w-40 bg-white text-black rounded shadow-lg py-2 z-30">
                  <Link to="/" onClick={() => setHomeOpen(false)} className="block px-3 py-2 hover:bg-gray-100">About us</Link>
                  <Link to="/error" onClick={() => setHomeOpen(false)} className="block px-3 py-2 hover:bg-gray-100">Error</Link>
                  <Link to="/booking" onClick={() => setHomeOpen(false)} className="block px-3 py-2 hover:bg-gray-100">Booking</Link>
                </div>
              )}
            </div>

            <div className="group relative">
              <button className="hover:text-yellow-400">Pages ▾</button>
            </div>

            <div className="group relative">
              <button className="hover:text-yellow-400">Rooms & Suites ▾</button>
            </div>

            <div className="group relative">
              <button className="hover:text-yellow-400">Services ▾</button>
            </div>

            <button className="hover:text-yellow-400">Blog</button>
            <button className="hover:text-yellow-400">Contact</button>
          </nav>
          <div className="flex items-center gap-4">
            <button aria-label="Search" className="hidden md:inline-flex">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M10 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm9.71 14.29-3.4-3.4a1 1 0 1 0-1.42 1.42l3.4 3.4a1 1 0 0 0 1.42-1.42z"/>
              </svg>
            </button>
            <button aria-label="Menu" className="md:hidden" onClick={() => setMobileOpen(true)}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"/>
              </svg>
            </button>

            <button className="hidden md:inline-flex bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-md font-semibold">
              Book Your Stay →
            </button>
          </div>

        </div>
      </div>
      {/* Mobile sidebar menu */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 right-0 w-72 max-w-[80%] bg-secondary text-white z-50 shadow-xl transform transition-transform">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-black" />
                <span className="text-lg font-semibold">Fixyland</span>
              </div>
              <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="p-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor"><path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.71 2.89 18.3 9.17 12 2.89 5.71 4.3 4.29l6.29 6.3 6.29-6.3z"/></svg>
              </button>
            </div>
            <nav className="px-4 py-4 space-y-2 text-sm">
              <button className="w-full flex items-center gap-2 px-2 py-2 rounded bg-white/10">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M10 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm9.71 14.29-3.4-3.4a1 1 0 1 0-1.42 1.42l3.4 3.4a1 1 0 0 0 1.42-1.42z"/></svg>
                <span>Search</span>
              </button>
              <button
                onClick={() => setHomeOpen((v) => !v)}
                className="w-full flex items-center justify-between px-2 py-2 rounded hover:bg-white/10"
              >
                <span>Home</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={`w-4 h-4 transition-transform ${homeOpen ? 'rotate-180' : ''}`} fill="currentColor"><path d="M7 10l5 5 5-5H7z"/></svg>
              </button>
              {homeOpen && (
                <div className="ml-2 pl-2 border-l border-white/10 space-y-1">
                  <Link to="/" onClick={() => { setHomeOpen(false); setMobileOpen(false); }} className="block px-2 py-2 rounded hover:bg-white/10">About us</Link>
                  <Link to="/error" onClick={() => { setHomeOpen(false); setMobileOpen(false); }} className="block px-2 py-2 rounded hover:bg-white/10">Error</Link>
                  <Link to="/booking" onClick={() => { setHomeOpen(false); setMobileOpen(false); }} className="block px-2 py-2 rounded hover:bg-white/10">Booking</Link>
                </div>
              )}

              <button className="w-full text-left px-2 py-2 rounded hover:bg-white/10">Pages ▾</button>
              <button className="w-full text-left px-2 py-2 rounded hover:bg-white/10">Rooms & Suites ▾</button>
              <button className="w-full text-left px-2 py-2 rounded hover:bg-white/10">Services ▾</button>
              <button className="w-full text-left px-2 py-2 rounded hover:bg-white/10">Blog</button>
              <button className="w-full text-left px-2 py-2 rounded hover:bg-white/10">Contact</button>

              <div className="pt-4">
                <Link to="/booking" onClick={() => setMobileOpen(false)} className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-md font-semibold">
                  Book Your Stay →
                </Link>
              </div>
            </nav>
          </aside>
        </>
      )}
    </header>
  );
};

export default Header;
