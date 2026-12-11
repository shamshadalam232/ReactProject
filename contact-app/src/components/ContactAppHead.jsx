import React from 'react'

export default function ContactAppHead({ contact , setsearch, search}) {

  const onChange = (e) => {
    setsearch(e.target.value)
  }


  return (
    <header className='bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-6 rounded-2xl shadow-lg'>

      <div className='max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6'>

        {/* Logo and Heading */}
        <div className='flex items-center gap-4'>
          <div className='bg-white/20 p-3 rounded-xl text-3xl'>
            👥
          </div>

          <div>
            <h1 className='text-3xl font-bold'>
              Contact Manager
            </h1>
            <p className='text-blue-100 text-sm mt-1'>
              Manage your contacts easily
            </p>
          </div>
        </div>

        {/* Search Box */}
        <div className='w-full md:w-96 relative'>
          <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl'>
            🔍
          </span>

          <input
            type="text"
            placeholder='Search contacts...'
            className='w-full bg-white text-gray-800 pl-12 pr-5 py-4 rounded-xl outline-none focus:ring-4 focus:ring-blue-300 placeholder:text-gray-400 shadow-md'
            value={search}
            onChange={onChange}
          />
        </div>

      </div>

    </header>
  )
}
