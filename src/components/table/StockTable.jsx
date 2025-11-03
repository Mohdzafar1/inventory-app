import React from 'react'
import "./stockTable.css"

const StockTable = () => {
  return (
    <div className='container-stock'>
      <div className='table-stock'>
        <h4>Stock Table</h4>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Abuix</th>
                <th>Price</th>
                <th>Supplier</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>ProductA</td>
                <td>500</td>
                <td>₹1500</td>
                <td>SupplierX</td>
              </tr>
              <tr>
                <td>ProductB</td>
                <td>600</td>
                <td>₹2000</td>
                <td>SupplierY</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
}

export default StockTable
