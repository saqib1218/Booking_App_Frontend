import React from "react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-gray-400 py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8 grid md:grid-cols-4 gap-12">

        {/* ------- LOGO + TEXT + SOCIAL ICONS ------- */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            {/* Replace with your logo */}
            <div className="w-10 h-10 bg-white rounded-sm"></div>
            <h1 className="text-2xl font-bold text-white">Fixyland</h1>
          </div>

          <p className="text-sm leading-6 text-gray-400">
            Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil
            impedit quo minus maxime placeat facere.
          </p>

          {/* Social icons */}
          <div className="flex gap-3 mt-4">
            <button className="w-9 h-9 flex items-center justify-center bg-gray-800 rounded hover:bg-gray-700">F</button>
            <button className="w-9 h-9 flex items-center justify-center bg-gray-800 rounded hover:bg-gray-700">X</button>
            <button className="w-9 h-9 flex items-center justify-center bg-gray-800 rounded hover:bg-gray-700">G</button>
            <button className="w-9 h-9 flex items-center justify-center bg-gray-800 rounded hover:bg-gray-700">In</button>
          </div>
        </div>

        {/* ------- EXPLORE ------- */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">EXPLORE</h3>

          <ul className="space-y-2 text-sm text-gray-400">
            <li className="hover:text-white cursor-pointer">About Hotel</li>
            <li className="hover:text-white cursor-pointer">Pricing</li>
            <li className="hover:text-white cursor-pointer">Hotel Staff</li>
            <li className="hover:text-white cursor-pointer">Latest News</li>
            <li className="hover:text-white cursor-pointer">Contact Us</li>
          </ul>
        </div>

        {/* ------- CONTACT ------- */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">CONTACT</h3>

          <p className="text-sm leading-6 text-gray-400">
            7521 Sabina Park, TX District Ink,<br /> Louisiana, USA
          </p>

          <p className="mt-3 text-sm font-medium text-gray-400">(+1) 987 654 3210</p>
          <p className="text-sm text-gray-400">info@domain.com</p>
        </div>

        {/* ------- NEWSLETTER ------- */}
        <div>
          <div className="bg-black/30 p-5 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold text-white mb-4">NEWSLETTER</h3>
            {/* Email input */}
            <div className="flex items-center bg-black/40 rounded-md px-3 py-2 mb-4">
              <input
                type="email"
                placeholder="Ex: info@domain.com"
                className="bg-transparent w-full outline-none text-sm text-gray-300 placeholder-gray-500"
              />
              <button className="text-gray-300 hover:text-white">
                ✈
              </button>
            </div>

            {/* Checkbox */}
            <label className="flex items-start gap-2 text-xs text-gray-400">
              <input type="checkbox" className="mt-1" />
              <span>I agree to all terms and policies</span>
            </label>
          </div>
        </div>

      </div>

      {/* ------- BOTTOM COPYRIGHT ------- */}
      <div className="border-t border-white/10 mt-12 pt-6">
        <div className="max-w-6xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between text-sm text-gray-500">

          <p>© Copyright 2025. Fixyland. All Rights Reserved.</p>

          <div className="flex gap-6 mt-3 md:mt-0">
            <p className="hover:text-gray-300 cursor-pointer">Terms and Conditions</p>
            <p className="hover:text-gray-300 cursor-pointer">Privacy Policy</p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
