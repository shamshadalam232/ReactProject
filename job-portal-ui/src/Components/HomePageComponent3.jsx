import React, { useState, useContext } from 'react'
import { MessageSquare } from "lucide-react";
import { jobsData } from '../data/data';
import JobDetail from '../Pages/JobDetail';
import { SavedJobsContext } from '../Context/SavedJobsContext';


export default function HomePageComponent3({ search, category, setcategory }) {

  const { savedjobs, setsavedjobs } = useContext(SavedJobsContext);

  const [selectedJob, setselectedJob] = useState(null)

  const filterdJobs = jobsData.filter((job) => {
    return (job.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || job.category === category)
    )
  })

  const handleSaveJob = (job) => {
     const isDuplicate = savedjobs.some((item) => item.id == job.id)

     if(isDuplicate){
      console.log("user allready exists")
     } else {
      setsavedjobs([...savedjobs, job]);
     }
   
}


  return (
    <div className='component3'>
      <div className='cardupar'>
        <h5>Showing 1-6 of 24 jobs</h5>
        <select className="category" value={category} onChange={(e) => setcategory(e.target.value)}>
          <option>All</option>
          <option>Frontend</option>
          <option>Backend</option>
          <option>Java</option>
          <option>Mobile</option>
        </select>
      </div>

      {
        filterdJobs.map((job) => (
          <div className="card" key={job.id} onClick={() => setselectedJob(job)}>
            <img
              src={job.image}
              alt='image'
              className='image2'
            />

            <div className="details">

              <div className="titleand">
                <h3>{job.title}</h3>
                <p>{job.company}</p>
              </div>

              <div className="postimeplot">
                <p>{job.location}</p>
                <p>{job.type}</p>
                <p>{job.category}</p>
                <p>{job.posted}</p>
              </div>

            </div>

            <div className="icon">
              <h4><MessageSquare onClick={(e) => {
                e.stopPropagation()
                handleSaveJob(job)
              }}/></h4>
            </div>
          </div>
        ))
      }

      {
        selectedJob && (
          <JobDetail
            selectedJob={selectedJob}
            setselectedJob={setselectedJob}
          />
        )
      }




    </div>
  )
}
