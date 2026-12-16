import React from 'react'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Website Design",
      description: "Modern and responsive website design for business.",
      category: "Design",
      status: "Completed",
      color: "bg-purple-100 text-purple-600"
    },
    {
      id: 2,
      title: "E-commerce Website",
      description: "Online shopping platform with modern interface.",
      category: "Development",
      status: "In Progress",
      color: "bg-blue-100 text-blue-600"
    },
    {
      id: 3,
      title: "Mobile Application",
      description: "A simple and user-friendly mobile application.",
      category: "Mobile",
      status: "Completed",
      color: "bg-green-100 text-green-600"
    },
    {
      id: 4,
      title: "Dashboard Design",
      description: "Admin dashboard with useful statistics and charts.",
      category: "Design",
      status: "In Progress",
      color: "bg-orange-100 text-orange-600"
    }
  ]

  return (
    <div className="min-h-screen bg-[#F8F6F0] p-6 md:p-10">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#263D32]">Projects</h1>
          <p className="text-gray-500 mt-2">
            Manage and track all your projects in one place.
          </p>
        </div>

        <button className="bg-[#263D32] text-white px-6 py-3 rounded-xl hover:bg-[#354f42] transition">
          + Add New Project
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">Total Projects</p>
          <h2 className="text-3xl font-bold text-[#263D32] mt-2">12</h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">Completed</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">8</h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">In Progress</p>
          <h2 className="text-3xl font-bold text-blue-600 mt-2">3</h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">Pending</p>
          <h2 className="text-3xl font-bold text-orange-500 mt-2">1</h2>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-[#263D32] mb-5">
          All Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => (
            <div key={project.id}
              className="border border-gray-100 rounded-xl p-5 hover:shadow-md transition"
            >
              <div className="flex justify-between items-center mb-4">
                <span className={`px-3 py-1 rounded-full text-sm $DIL0`}>
                  {project.category}
                </span>

                <span className={`text-sm ${
                  project.status === "Completed"
                    ? "text-green-600"
                    : "text-blue-600"
                }`}>
                  ● {project.status}
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#263D32] mb-2">
                {project.title}
              </h3>

              <p className="text-gray-500 text-sm">
                {project.description}
              </p>

              <div className="border-t border-gray-100 mt-5 pt-4 flex justify-between items-center">
                <span className="text-sm text-gray-400">
                  Project #{project.id}
                </span>

                <button className="text-[#263D32] font-semibold text-sm hover:underline">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default Projects