import { useState } from "react";

function Card({id,image,info,price,name,removeTourHandler}){
    const [readmore , setReadmore] = useState(false) ; 
    function readmorehandler(){
        setReadmore(!readmore) ; 
    }
    let description ;
    if(readmore){
        description = `${info}` ; 
    }
    else{
        description = `${info.substring(0,200)} ....` ; 
    }
    return (
        <div className="card">

            <img src={image} className="image  "></img>
            <div className="tour-info">
                <div className="tour-details">
                    <h4 className="tour-price">₹ {price}</h4>
                    <h4 className="tour-name">{name}</h4>
                </div>
                <div className="description">
                    {description}
                    <span className="read-more" onClick={readmorehandler}>
                        {readmore ? `Show Less` : `Read More`}
                    </span>
                </div>
            </div>
            
            <button className="btn-red" onClick={()=>removeTourHandler(id)}>
                Not Interested
            </button>
        </div> 
    ) ; 
}

export default Card ;