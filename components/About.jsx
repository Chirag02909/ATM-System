import React from 'react'
import { FaBookmark, FaHandshake, FaDollarSign } from 'react-icons/fa'

const About = () => {
  const items = [
    {
      icon: <FaBookmark />,
      title: 'Easy & simple way for booking',
      desc: "Welcome to VenueServ, your go-to platform for effortlessly booking your ideal venue. Whether it's a wedding, corporate event, or special celebration, we make the process simple and stress-free.",
    },
    {
      icon: <FaHandshake />,
      title: 'Trusted booking system',
      desc: "Experience peace of mind with VenueServ's trusted system ensuring secure transactions, verified listings, and transparent communication for your perfect venue.",
    },
    {
      icon: <FaDollarSign />,
      title: 'Best platform to list your venue',
      desc: "List your venue on VenueServ to reach potential clients, manage bookings easily, and grow your business with our friendly interface.",
    },
  ]

  return (
    <section className="py-16 text-center bg-[#1b1b1b] text-white">
      <h2 className="text-3xl font-bold mb-10 text-[#f7f1ea]">About Us</h2>
      <div className="flex flex-wrap justify-center gap-10">
        {items.map((item, i) => (
          <div key={i} className="bg-[#fff6f2] text-[#2d1b0f] p-8 rounded-xl w-[340px] shadow-lg">
            <h3 className="flex items-center text-2xl font-bold gap-2 text-[#713b1d] mb-4">{item.icon} {item.title}</h3>
            <p className="text-gray-800">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default About
