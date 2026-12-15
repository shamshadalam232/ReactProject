import React, { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import Dashboard from './pages/Dashboard'
import Alltasks from './pages/Alltasks'
import MyTask from './pages/MyTask'
import Setting from './pages/Setting'
import AddTask from './pages/AddTask'

export default function App() {

  const [isOpen, setisOpen] = useState(false)

  const [task, settask] = useState(() => {
    const data = localStorage.getItem("task")
    return JSON.parse(data) ?? []
  })

  const [edit, setedit] = useState(null)

  const [theme, settheme] = useState( () => {
    const data = localStorage.getItem("theme")
    return JSON.parse(data) 
  }
  )

   useEffect(() => {
    localStorage.setItem("task", JSON.stringify(task))
  }, [task])

  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(theme))
  },[theme])

  console.log(task)

  useEffect(() => {

    console.log("Current Theme:", theme);

  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}, [theme]);


  return (
    <>
    {isOpen && <AddTask isOpen={isOpen} setisOpen={setisOpen} settask={settask} edit={edit} setedit={setedit}/>}
    <Routes>
      <Route path='/' element={<MainLayout />}>

      <Route index element={<Dashboard isOpen={isOpen} setisOpen={setisOpen} task={task} />} />
      <Route path='alltask' element={<Alltasks isOpen={isOpen} setisOpen={setisOpen} task={task} edit={edit} setedit={setedit} />} />
      <Route path='mytask' element={<MyTask isOpen={isOpen} setisOpen={setisOpen} task={task}/>} />
      <Route path='setting' element={<Setting settheme={settheme}/>} />

      </Route>
    </Routes>
    </>
  )
}
