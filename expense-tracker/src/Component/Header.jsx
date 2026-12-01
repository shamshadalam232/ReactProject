import React from 'react'
import { Wallet } from 'lucide-react'

export default function Header() {
  return (
    <>
    <div className='flex items-center justify-center'>
      <div>
        <Wallet size={48} color="#2a28b5"/>
      </div>
      <div className='text-5xl'>
        Expense Tracker
      </div>
      </div>

      <div className='flex items-center justify-center m-3'>
         <div className='h-2 w-20 bg-blue-700 rounded-2xl'></div>
      </div>
      
      </>
  )
}
