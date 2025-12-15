import React from 'react'

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-6 bg-[#fff6f2]">
      <h1 className="text-2xl font-bold text-orange-600">VenueServ</h1>
      <ul className="flex gap-8 text-lg">
        <li><a href="#" className="hover:text-orange-600">Home</a></li>
        <li><a href="#" className="hover:text-orange-600">Explore</a></li>
        <li><a href="#" className="hover:text-orange-600">Contact</a></li>
      </ul>
      <button className="bg-orange-600 text-white px-5 py-2 rounded hover:bg-orange-700">Login</button>
    </nav>
  )
}

export default Navbar
