import React, { useState } from 'react'
import HomePageComponent from '../Components/HomePageComponent'
import HomePageComponent2 from '../Components/HomePageComponent2'
import HomePageComponent3 from '../Components/HomePageComponent3'

export default function HomePage() {

  const [search, setSearch] = useState("")

  const [category, setcategory] = useState("All")

  return (
    <div>
      <HomePageComponent 
      search={search}
      setSearch={setSearch}
      />

      <div className='page2'>
        <div className="sidebar">
          <HomePageComponent2 
          category={category} 
          setcategory={setcategory}
          />
        </div>

        <div className="jobsSection">
          <HomePageComponent3 search={search} category={category} setcategory={setcategory}/>
        </div>
      </div>

    </div>
  )
}
