import React from 'react'

const Hero = () => {
  return (
    <section className="flex justify-between items-center px-16 py-20">
      <div className="max-w-lg">
        <h1 className="text-5xl font-bold mb-6 text-gray-900">Discover Your Ideal Venue</h1>
        <p className="text-lg text-gray-700 mb-8">
          Create unforgettable moments of your event whether planning a wedding, corporate event, or special celebration, 
          we connect you with the perfect venue to bring your vision to life.
        </p>
        <div className="flex gap-4">
          <button className="bg-[#713b1d] text-white px-6 py-3 rounded-lg shadow hover:bg-[#5b2d16]">Explore Venues</button>
          <button className="bg-gray-900 text-white px-6 py-3 rounded-lg shadow hover:bg-gray-700">List Your Venue</button>
        </div>
      </div>
      <img src="https://cdn-icons-png.flaticon.com/512/747/747376.png" alt="illustration" className="w-[400px]" />
    </section>
  )
}

export default Hero
