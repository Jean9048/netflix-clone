import React from 'react'

const Subscriptions = () => {
  return (
    <div className="flex flex-col items-center gap-5 py-10 px-4">
      <div className="text-center text-sm sm:text-base">
        Ready to watch? Enter your email to create or restart your membership.
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-xl">
        <input
          className="border border-gray-500 p-3 w-full rounded bg-transparent text-white placeholder-gray-400"
          type="email"
          placeholder="Email Address"
        />
        <button className="bg-red-600 text-white text-lg sm:text-2xl py-2 px-5 rounded hover:bg-red-700 w-full sm:w-auto whitespace-nowrap">
          Get Started
        </button>
      </div>
    </div>
  )
}

export default Subscriptions