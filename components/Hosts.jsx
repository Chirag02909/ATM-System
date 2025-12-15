import React from 'react'

const Hosts = () => {
  return (
    <section className="bg-[#1b1b1b] text-white flex justify-center py-16 px-12">
      <div className="flex gap-16 max-w-6xl items-center">
        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836" alt="restaurant" className="rounded-xl w-[500px]" />
        <div className="bg-[#fff6f2] text-[#2d1b0f] p-10 rounded-xl shadow-lg max-w-lg">
          <h2 className="text-3xl font-bold mb-4 text-[#713b1d]">Top-Rated Hosts on VenueServ</h2>
          <p className="mb-4 text-gray-700">
            Discover why our hosts are consistently rated the best. Enjoy unparalleled service, unmatched deals, 
            and a seamless booking experience that lets you focus on what truly matters.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-800">
            <li>Exclusive, unbeatable deals</li>
            <li>Friendly, responsive hosts & 24/7 support</li>
            <li>100% secure payment system</li>
            <li>Verified reviews from real guests</li>
            <li>Detailed venue descriptions and images</li>
            <li>Flexible booking options to suit your needs</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hosts
