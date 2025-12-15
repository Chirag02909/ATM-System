import React from 'react'
import { FaBuilding, FaCheckCircle, FaUserTie, FaSmile } from 'react-icons/fa'

const Stats = () => {
  const data = [
    { icon: <FaBuilding size={28} />, value: '1500+', label: 'Total Venues Available' },
    { icon: <FaCheckCircle size={28} />, value: '8500+', label: 'Overall Bookings done' },
    { icon: <FaUserTie size={28} />, value: '5000+', label: 'On-site Venue owners' },
    { icon: <FaSmile size={28} />, value: '6600+', label: 'Satisfied customers' },
  ]

  return (
    <section className="bg-[#fff1ea] py-14 text-center">
      <div className="flex justify-center flex-wrap gap-14">
        {data.map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <span className="text-[#713b1d]">{item.icon}</span>
            <h3 className="text-2xl font-bold text-[#713b1d]">{item.value}</h3>
            <p className="text-gray-700">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats
