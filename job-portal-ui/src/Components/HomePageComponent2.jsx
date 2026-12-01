import React from 'react'
import { ReceiptText, BringToFront, SendToBack, Fullscreen, TabletSmartphone, Building, Workflow } from "lucide-react";

export default function HomePageComponent2() {
  return (
    <div className='filterby'>
      <div className='filtercategory'>
        <h4>Filter by category</h4>
      </div>

      <div className='filterselect'>
        <BringToFront />
        <h3>All Categories</h3>
      </div>

      <div className='filterselect'>
        <SendToBack />
        <h3>Frontend</h3>
      </div>

      <div className='filterselect'>
        <Fullscreen />
        <h3>Backend</h3>
      </div>

      <div className='filterselect'>
        <TabletSmartphone />
        <h3>Full Stack</h3>
      </div>

      <div className='filterselect'>
        <Building />
        <h3>Mobile</h3>
      </div>

      <div className='filterselect'>
        <Workflow />
        <h3>UI/UX</h3>
      </div>
      

    </div>
  )
}
