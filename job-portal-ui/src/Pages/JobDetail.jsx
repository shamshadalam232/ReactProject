import React from 'react'

export default function JobDetail({selectedJob, setselectedJob}) {

  
 return (
  <div className="modalOverlay">

    <div className="modal">

      <div className="modalTop">

        <div className="leftSide">

          <img
            src={selectedJob.image}
            alt="logo"
            className="modalImage"
          />

          <div>
            <h2>{selectedJob.title}</h2>
            <p>{selectedJob.company}</p>
          </div>

        </div>


        <button
          className="closeBtn"
          onClick={() => setselectedJob(null)}
        >
          X
        </button>

      </div>


      <div className="modalInfo">

        <p>{selectedJob.location}</p>
        <p>{selectedJob.type}</p>
        <p>{selectedJob.posted}</p>

      </div>


      <div className="description">

        <h3>Job Description</h3>

        <p>
          We are looking for a skilled developer
          to build amazing user interfaces.
        </p>

      </div>

    </div>

  </div>
)
    
  }
    
  

