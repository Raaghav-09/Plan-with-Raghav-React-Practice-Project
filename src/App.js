import React, { useState } from "react";
import Tours from "./Components/Tours.js";
import data from './data.js'

const App = () => {
  const [tours,setTours] = useState(data) ; 

  function removeTourHandler(id){
    const newTour = tours.filter((tour)=>{
      return tour.id !== id ; 
    })
    setTours(newTour) ; 
  }

  if(tours.length === 0){
    return(
      <div className="refresh">
        <h2> No Tours Left</h2>
        <button className="btn-white" onClick={()=>setTours(data)}> 
          Refresh 
        </button>
      </div>
    ) ;
  } ; 

  return(
    <div>
      <Tours tours={tours} removeTourHandler={removeTourHandler}>

      </Tours>
    </div>
  )
};

export default App;
