import React, { useRef, useEffect, useState } from 'react'
import LineChart from 'react-linechart';
import "./style/lineChartDashboard.css"

const LineChartDashboard = () => {

  const chartRef = useRef(null);
  const [chartWidth, setChartWidth] = useState(600);

  const data = [
    {
      color: "white",
      points: [
        { x: 1, y: 2 },
        { x: 3, y: 5 },
        { x: 7, y: -3 }
      ]
    }
  ];

  useEffect(() => {
    const updateWidth = () => {
      if (chartRef.current) {
        setChartWidth(chartRef.current.offsetWidth - 40); // padding adjust
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);

    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return (
    <div className='linechart-container' ref={chartRef}>
      <div className="line-card">
        <h1>Inventory Trend</h1>
        <LineChart 
          width={chartWidth}
          height={350}
          data={data}
        />
      </div>
    </div>
  )
}

export default LineChartDashboard;
