import React from 'react'
import "./KpiCard.css"
import { FaBoxes, FaDollarSign, FaShoppingCart, FaExclamationTriangle } from "react-icons/fa";

const KpiCard = () => {
    const itemsKpi = [
  { name: "2000", count: "Stocked Item", icon: <FaBoxes /> },
  { name: "2000", count: "Total Worth", icon: <FaDollarSign /> },
  { name: "2000", count: "Item Sold", icon: <FaShoppingCart /> },
  { name: "2000", count: "Low Stock", icon: <FaExclamationTriangle /> },
];
  return (
    <div className='container-card'>
         <div className='main-card'>
           {itemsKpi.map((item)=>{
            return(
                <div className="card-item">
  <div className="kpi-icon">{item.icon}</div>
  <h3>{item.count}</h3>
  <h3>${item.name}</h3>
</div>

            )
           })}
         </div>
    </div>
  )
}

export default KpiCard