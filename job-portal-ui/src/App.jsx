import { useState } from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import './App.css'
import HomePage from './Pages/HomePage'
import AboutPage from './Pages/AboutPage'
import SavedJobs from './Pages/SavedJobs'
import JobDetail from './Pages/JobDetail'
import Navbar from "./Navbar";

function App() {
 

  return (
    <>
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/savedjob" element={<SavedJobs />} />
      <Route path="/jobdetail" element={<JobDetail />} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
