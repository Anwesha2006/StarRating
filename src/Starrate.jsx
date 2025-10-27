import React,{useState} from 'react'
import { FaStar } from "react-icons/fa"
export default function Starrating(){
    const[rating,setRating]=useState(0);
    const[hover,setHover]=useState(0);

  return (
    <div style={Styles.container}>
        {[...Array(5)].map((_,index)=>{
        const StarValue=index+1;
        return(
            <FaStar
     key={StarValue}
     size={40}
     style={Styles.star}
     color={StarValue<=(hover||rating)?"#ffc107":"#e4e5e9"}
     onClick={()=>setRating(StarValue)}
     onMouseClick={()=>setHover(StarValue)}
     onMouseLeave={()=>setHover(0)}
     />
        )
    })}
    <p style={Styles.text}>Rating:{rating}/5</p>
    </div>
  )
}
const Styles={
    container:{
       textAlign: "center",
       marginTop: "30px"
    },
    star:{
         cursor: "pointer",
         transition: "color 0.2s"
    },
    text:{
     fontSize:"40px",
     color: "#333"
    }
}

