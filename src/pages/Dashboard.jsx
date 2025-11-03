import React, { useState } from 'react'
import Sidebar from '../components/sidebar/Sidebar'
import './dashboard.css'
import Navbar from '../components/navbar/Navbar'
import KpiCard from '../components/cards/KpiCard'
import LineChartDashboard from '../components/charts/LineChartDashboard'
import StockTable from '../components/table/StockTable'
import PieChart from '../components/charts/PieChart'

const Dashboard = () => {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <div className='dashboard-container'>
      
       <div className={openSidebar ? 'dashboard-sidebar open' : 'dashboard-sidebar'}>
        <Sidebar setOpenSidebar={setOpenSidebar}/>
       </div>

       <div className='dashboard-main-content'>
        <Navbar toggleSidebar={() => setOpenSidebar(!openSidebar)} />
        <div className='dashboard-main'>
           <KpiCard/>
            <div className='carts-dashboard'>
               <div className='line-dashboard'>
                <LineChartDashboard/>
               </div>
               <div className='pie-dashboard'>
                  <PieChart/>
               </div>
            
            </div>
           <StockTable/>
        </div>
       </div>

    </div>
  )
}

export default Dashboard
