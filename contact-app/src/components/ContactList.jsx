
import React from 'react'

export default function ContactList({contact, setedit, setcontact, search, setsearch}) {

  const filteredContacts = contact.filter((item) => {
    return item.name.toLowerCase().includes(search.toLowerCase())
  })

  const handleEdit = ({elem, index}) => {
    setedit({elem, index})
  }

  const handleDelete = ((deleteIndex) => {
    setcontact((prev) => {
      return prev.filter((item,index) => {
        return deleteIndex !== index
      })
    })
  })

  return (

    <div className='bg-white p-8 rounded-3xl shadow-lg w-full'>

      {/* Heading */}
      <div className='flex justify-between items-center mb-8'>
        <h2 className='text-2xl font-bold text-gray-900'>
          👥 All Contacts
        </h2>

        <span className='bg-blue-100 text-blue-600 px-5 py-3 rounded-full font-bold'>
          Total : {contact.length}
        </span>
      </div>

      {/* Contact Items */}
      <div className='flex flex-col gap-4'>

        {/* Contact 1 */}
       

          

            {filteredContacts.map((elem, index)=> {
              return  <div key={index} className='border-2 border-gray-200 rounded-2xl p-6 flex items-center justify-between'>
               <div className='flex items-center gap-6'>
              
              <div className='w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold'>
              {elem.name[0]}
            </div>

            <div>
              <h3 className='text-xl font-bold text-gray-900 mb-2'>
                {elem.name}
              </h3>
              <p className='text-gray-600 mb-1'>📞 {elem.phoneNo}</p>
              <p className='text-gray-600 mb-1'>✉️ {elem.email}</p>
              <p className='text-gray-600'>🏠 {elem.address}</p>
            </div>
          </div>

          <div className='flex gap-3'>
            <button onClick={() => handleEdit({elem, index})} className='bg-blue-100 text-blue-600 p-4 rounded-xl'>✏️</button>
            <button onClick={() => handleDelete(index)} className='bg-red-100 text-red-600 p-4 rounded-xl'>🗑️</button>
          </div>
           </div>
            })}
           


      </div>
    </div>
  )
}
