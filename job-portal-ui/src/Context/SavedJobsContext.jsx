import { createContext, useState, useEffect } from "react";

export const SavedJobsContext = createContext()

export default function SavedJobsProvider({ children }) {

  const [savedjobs, setsavedjobs] = useState(() => {
      const storedJobs = localStorage.getItem("savedJobs")

      return storedJobs ? JSON.parse(storedJobs) : []
    })

    const removeJobs = (id) => {
      
      const upadatedJobs = savedjobs.filter((job) => job.id !== id)

      setsavedjobs(upadatedJobs)
    }

    useEffect(() => {
         localStorage.setItem("savedJobs", JSON.stringify(savedjobs))
    }, [savedjobs])


   return (
  <SavedJobsContext.Provider
    value={{ savedjobs, setsavedjobs, removeJobs }}
  >
    {children}
  </SavedJobsContext.Provider>
)

}