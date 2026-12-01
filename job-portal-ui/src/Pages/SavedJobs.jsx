import React, { useContext } from 'react'
import SavedJobComponent1 from '../Components/SavedJobComponent1'
import SavedJobComponent2 from '../Components/SavedJobComponent2'
import { SavedJobsContext } from '../Context/SavedJobsContext'


export default function SavedJobs() {
  const { savedjobs } = useContext(SavedJobsContext);
  console.log(savedjobs)
  return (
    <div>
      <SavedJobComponent1 />
      <SavedJobComponent2 savedjobs={savedjobs}/>
    </div>
  )
}
