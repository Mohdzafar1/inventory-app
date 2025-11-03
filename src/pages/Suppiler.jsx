import React from 'react'
import "./dashboard.css"
import Navbar from '../components/navbar/Navbar'
import Sidebar from '../components/sidebar/Sidebar'

const Suppiler = () => {
    const [openSidebar, setOpenSidebar] = React.useState(false);
  
  return (
     <div className='dashboard-container'>
      
       <div className={openSidebar ? 'dashboard-sidebar open' : 'dashboard-sidebar'}>
        <Sidebar/>
       </div>

       <div className='dashboard-main-content'>
        <Navbar toggleSidebar={() => setOpenSidebar(!openSidebar)} />
       <div>
         <h1>Suppiler coming soon...........</h1>
       </div>
       </div>
       

    </div>
  )
}

export default Suppiler
