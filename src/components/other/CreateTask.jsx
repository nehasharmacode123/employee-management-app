import React from 'react'

const CreateTask = () => {
  return (
   <div className="min-h-screen bg-black text-white p-10 relative">
      {/* Logout Button */}
      <button className="absolute top-8 right-10 bg-red-600 hover:bg-red-700 px-4 py-2 rounded">
        Log Out
      </button>

      {/* Greeting */}
      <h2 className="text-2xl font-semibold mb-8">
        Hello <span className="text-yellow-400">Neha 👋</span>
      </h2>

      {/* Task Form */}
      <form className="flex bg-gray-900 p-6 rounded-lg gap-6 items-start justify-between">
        {/* Left Inputs */}
        <div className="flex flex-col gap-4 w-1/2">
          <div>
            <label className="block text-sm mb-1">Task Title</label>
            <input
              type="text"
              placeholder="Make a UI design"
              className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Date</label>
            <input
              type="date"
              className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Assign to</label>
            <input
              type="text"
              placeholder="employee name"
              className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Category</label>
            <input
              type="text"
              placeholder="design, dev, etc"
              className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700"
            />
          </div>
        </div>

        {/* Right Description */}
        <div className="w-1/2">
          <label className="block text-sm mb-1">Description</label>
          <textarea
            rows="8"
            placeholder="Task details..."
            className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 mb-4"
          ></textarea>

          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 mt-4 text-white px-6 py-2 rounded"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateTask