
import React from 'react'

const Compony = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          About Our Company
        </h1>
        <p className="text-gray-500 mt-2">
          Learn more about who we are and what we do.
        </p>
      </div>

      {/* Hero */}
      <div className="bg-[#263D32] text-white rounded-2xl p-10 mb-8">
        <h2 className="text-3xl font-bold mb-4">
          We Build Better Futures
        </h2>

        <p className="text-gray-200 max-w-xl">
          We are a creative team focused on innovation,
          quality and delivering the best solutions
          for our customers.
        </p>

        <button className="btn bg-white text-[#263D32] mt-6">
          Learn More
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-3xl font-bold text-[#263D32]">10+</h2>
          <p className="text-gray-500 mt-2">Years Experience</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-3xl font-bold text-[#263D32]">250+</h2>
          <p className="text-gray-500 mt-2">Happy Clients</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-3xl font-bold text-[#263D32]">120+</h2>
          <p className="text-gray-500 mt-2">Projects Done</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-3xl font-bold text-[#263D32]">15+</h2>
          <p className="text-gray-500 mt-2">Team Members</p>
        </div>

      </div>

      {/* Mission and Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">

        <div className="bg-white p-7 rounded-xl shadow-sm">
          <h2 className="text-xl font-bold text-[#263D32] mb-3">
            Our Mission
          </h2>

          <p className="text-gray-500 leading-7">
            Our mission is to provide high-quality services
            and create meaningful experiences for our customers.
          </p>
        </div>

        <div className="bg-white p-7 rounded-xl shadow-sm">
          <h2 className="text-xl font-bold text-[#263D32] mb-3">
            Our Vision
          </h2>

          <p className="text-gray-500 leading-7">
            Our vision is to become a trusted company
            through creativity, innovation and teamwork.
          </p>
        </div>

      </div>

      {/* Team */}
      <div className="bg-white p-7 rounded-xl shadow-sm">

        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Our Team
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

          {[
            { name: 'John Smith', role: 'CEO & Founder' },
            { name: 'Sarah Johnson', role: 'Designer' },
            { name: 'Michael Brown', role: 'Developer' }
          ].map((person, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-xl text-center">

              <div className="w-20 h-20 rounded-full bg-[#DCE8DE] mx-auto mb-4 flex items-center justify-center text-3xl">
                👤
              </div>

              <h3 className="font-bold text-gray-800">
                {person.name}
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                {person.role}
              </p>

            </div>
          ))}

        </div>
      </div>

    </div>
  )
}

export default Compony
