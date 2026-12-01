import React from 'react'
import { Search } from 'lucide-react';

export default function HomePageComponent({search, setSearch}) {
  return (
    <div className='Component1'>
        <div className='jobbox'>
            <h1>Find Your Dream Job</h1>
            <p>Search From thousands of job opportunities and start your career today</p>
        </div>

        <div className="allcomponenet">

        
        <div className="searchbox">
           <Search />
          <input type="text" placeholder="Search Job title, Company... " value={search} onChange={(e) => setSearch(e.target.value)}/>
        </div>
        


           <div className="category-box">
            <select className="category">
                <option>All Categories</option>
                <option>Electronics</option>
                <option>Fashion</option>
                <option>Furniture</option>
                <option>Groceries</option>
            </select>
           </div>


            <div className="alltype">
            <select className="category">
                <option>All Type</option>
                <option>Electronics</option>
                <option>Fashion</option>
                <option>Furniture</option>
                <option>Groceries</option>
            </select>
            </div>


            <div>
                <button className='button2'>Search</button>
            </div>
        </div>
       
       
    </div>
  )
}
