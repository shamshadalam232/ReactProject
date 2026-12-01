import React from 'react'
import { Bookmark } from 'lucide-react'

export default function SavedJobComponent1() {
  return (
    <div className='savedjob'>
        <div className="savedjob1">
            <h1>Saved Jobs</h1>
            <p>Jobs you have Saved for Later</p>
        </div>
        <div className="savedjob2">
           <Bookmark size={70} color="#270ee1" className='bookmark'/>
        </div>
    </div>
  )
}
