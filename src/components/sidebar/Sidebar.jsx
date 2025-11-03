import React from 'react'
import './sidebar.css'
import { TbDashboardFilled } from "react-icons/tb";
import { FaBox, FaShoppingCart, FaUserFriends, FaChartBar } from "react-icons/fa";
import { MdLocalShipping } from "react-icons/md";
import { Link } from 'react-router-dom';
import { ImCross } from "react-icons/im";
import { RiLoginBoxFill } from "react-icons/ri";
import { FaSignInAlt } from "react-icons/fa";
import logo from "../../assest/Screenshot 2025-11-03 001855.png"


// import { NavLink } from "react-router-dom";

const Sidebar = ({setOpenSidebar}) => {

  const menuItems = [
    { name: 'Dashboard', icon: <TbDashboardFilled />, path: '/dashboard' },
    { name: 'Product', icon: <FaBox />, path: '/product' },
    { name: 'Order', icon: <FaShoppingCart />, path: '/order' },
    { name: 'Supplier', icon: <MdLocalShipping />, path: '/supplier' },
    { name: 'Customer', icon: <FaUserFriends />, path: '/customer' },
    { name: 'Report', icon: <FaChartBar />, path: '/report' },
      { name: 'Login', icon: <RiLoginBoxFill />, path: '/login' },
    { name: 'Register', icon: <FaSignInAlt />, path: '/register' },
  ];

  return (
    <div className='sidebar-container'>
      <h3 className='sidebar-heading' style={{color:"white",paddingTop:"15px"}}>
      <img src={logo}  id="logo"/>
      {/* Inventory   */}
      <span id="crossIcon" style={{fontSize:"17px",paddingLeft:"40px"}}><ImCross onClick={()=>setOpenSidebar(false)}/></span>
      
      </h3>
      <div className='menu-list'>
        {menuItems.map((item) => (
          <Link
            to={item.path} 
            key={item.name} 
            className='sidebar-link'
            activeclassname="active"
          >
            <span className='icon'>{item.icon}</span>
            <span className='text'>{item.name}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Sidebar
