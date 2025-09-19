'use client';
import { useEffect, useState } from 'react';

export default function BookSiteVisit() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true); // auto open after 3 sec
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          {/* Blurred background */}
          <div
            className="absolute inset-0 backdrop-blur-sm bg-black/40"
            onClick={() => setIsOpen(false)} // click outside closes
          />

          {/* Modal */}
          <div className="relative bg-black text-white w-full max-w-lg rounded-xl shadow-lg p-6 z-10 animate-scaleIn">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white text-2xl"
            >
              ✕
            </button>

            <h2 className="text-4xl font-bold text-blue-400 mb-4">
              BOOK A FREE SITE VISIT
            </h2>
            <p className="mb-6 text-gray-300">
              Send us a message and we’ll get back to you shortly.
            </p>

            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Name *"
                  className="p-3 rounded-md bg-gray-800 text-white w-full"
                />
                <input
                  type="text"
                  placeholder="Phone Number *"
                  className="p-3 rounded-md bg-gray-800 text-white w-full"
                />
                <input
                  type="email"
                  placeholder="E-mail *"
                  className="p-3 rounded-md bg-gray-800 text-white w-full"
                />
                <input
                  type="text"
                  placeholder="Street Address *"
                  className="p-3 rounded-md bg-gray-800 text-white w-full"
                />
              </div>

              <p className="mt-4 font-semibold">Select the product *</p>
              <div className="grid grid-cols-2 gap-2 text-gray-300">
                <label>
                  <input type="checkbox" className="mr-2" /> CCTV Surveillance
                </label>
                <label>
                  <input type="checkbox" className="mr-2" /> Home Security
                </label>

                <label>
                  <input type="checkbox" className="mr-2" /> Entry Management
                  Solution
                </label>
              </div>

              <textarea
                placeholder="Your Message *"
                className="w-full p-3 rounded-md bg-gray-800 text-white mt-4"
                rows={4}
              />

              <button
                type="submit"
                className="w-full  bg-blue-400 hover:bg-blue-800 py-3 rounded-full text-lg font-bold mt-4"
              >
                BOOK{' '}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
