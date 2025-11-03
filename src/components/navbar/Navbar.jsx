import React, { useState } from 'react'
import { FaUserCircle } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import "./navbar.css"
import { FaBell } from "react-icons/fa";


const Navbar = ({ toggleSidebar }) => {

  const [openMenu, setOpenMenu] = useState(false);

  const handleMenuToggle = () => {
    setOpenMenu(!openMenu);
  };

  return (
    <div className='container-nav'>
        <div className='navbar-main'>

          <div className="left-nav">
            <GiHamburgerMenu className="hamburger" onClick={toggleSidebar} />
            <h3>Inventory Dashboard</h3>
          </div>

          <div className='right-nav-item'>
            <div className='search-bar'>
              <input type="text" placeholder='search...'/>
            </div>

            <div className='profile-user' onClick={handleMenuToggle}>
              <span style={{color:"yellow"}}><FaBell/></span>

              <FaUserCircle/>
             
            </div>

            {/* Dropdown Menu */}
            {openMenu && (
              <div className="dropdown-menu">
                <p>Profile</p>
                <p>Logout</p>
              </div>
            )}
          </div>

        </div>
    </div>
  )
}

export default Navbar
