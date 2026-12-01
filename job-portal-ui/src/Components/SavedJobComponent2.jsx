import React, { useContext } from 'react'
import { MessageSquare } from "lucide-react";
import { SavedJobsContext } from '../Context/SavedJobsContext';

export default function SavedJobComponent2({savedjobs}) {

    const { removeJobs } = useContext(SavedJobsContext)

  return (
    <div>
    {
        savedjobs.map((job) => (
            <div className="card1" key={job.id}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
              alt='image'
              className='image2'
            />

            <div className="details">

              <div className="titleand">
                <h3>{job.title}</h3>
                <p>Google</p>
              </div>

              <div className="postimeplot">
                <p>Remote</p>
                <p>Full Time</p>
                <p>Frontend</p>
                <p>2 days ago</p>
              </div>

            </div>

            <div className="icon">
              <h4><MessageSquare /></h4>
              <button onClick={() => {removeJobs(job.id)}}>
                  Remove
                </button>
            </div>
          </div>
        ))
        
    }
    </div>
  )
}
