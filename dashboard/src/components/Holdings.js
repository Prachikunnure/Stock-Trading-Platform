import React, { useState, useEffect } from "react"; //useeffect for connecting to the API
import axios from "axios" ; //it is react frontend package
import { VerticalGraph } from './VerticalGraph';


  // import { holdings } from "../data/data";
  // Here we are taking the database from the backend and hence its giving us an error.for that cors and body-parser setup  

const Holdings = () => {

  const [allholdings,setAllHoldings]=useState([]);

  useEffect(() => {
  axios.get("http://localhost:3002/addHoldings").then((res) => {
    console.log("API data:", res.data.allholdings);  // will now show the array
    setAllHoldings(res.data.allholdings);  // FIXED LINE //this will connect to the link
  });
}, []);


const labels=allholdings.map((subArray=>subArray["name"]));

 const data = {
  labels,
  datasets: [
    {
      label: "Stock Price",
      data: allholdings.map((stock) =>stock.price ),
      backgroundColor: 'rgba(255, 99, 132, 0.5)',
    }
   
  ],
};

  return (
    <>
      <h3 className="title">Holdings ({allholdings.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg. cost</th>
            <th>LTP</th>
            <th>Cur. val</th>
            <th>P&L</th>
            <th>Net chg.</th>
            <th>Day chg.</th>
          </tr>
       

           {allholdings.map((stock, index) => {
            const curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg * stock.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";

            //  we will automatically get index of obj by map
            return (
              <tr key={index}> 
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td>{curValue.toFixed(2)}</td>
                <td className={profClass}>
                  {(curValue - stock.avg * stock.qty).toFixed(2)}
                </td>
                <td className={profClass}>{stock.net}</td>
                {/* It will show profit or loss depending on the value */}
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}
        </table>
      </div> 

      <div className="row">
        <div className="col">
          <h5>
            29,875.<span>55</span>{" "}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            31,428.<span>95</span>{" "}
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
       <h5>1,553.40 (+5.20%)</h5> 
           <p>P&L</p>
        </div>
     </div>
     <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
