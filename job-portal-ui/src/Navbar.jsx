import React from 'react'
import "./App.css"
import { Bell } from 'lucide-react'
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className='main'>
        <div className='logo'>
            <img className='image1' src='https://cdn.vectorstock.com/i/1000v/74/47/job-portal-logo-design-template-concept-vector-37017447.jpg' alt='img' />
            <h2>JobPortal</h2>
        </div>
        <div className='beech'>
            <Link to='/'><h3>Home</h3></Link>
            <Link to='/savedjob'><h3>Saved Jobs</h3></Link>
            <Link to='/about'><h3>About</h3></Link>
        </div>
        <div className='lastwala'>
            <button className='button1'>Post a Job</button>
            <Bell />
            <img className='image1' src='https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740&q=80' alt='photo'/>
        </div>
    </div>
  )
}
