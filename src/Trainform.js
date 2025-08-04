import { useState } from "react";

export function Trainform() {
    const[trainName,setname]=useState()
    const[startTime,setstartTime]=useState()
    const[source,setsourcce]=useState()
    const[destination,setdestination]=useState()
    const handleForm=(e)=>{
        e.preventDefault(); //to prevent automatic submit
        fetch(`http://localhost:8080/add`,
           { method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify({trainName,startTime,source,destination})
        })
    }
   

  return (
    <div  >
    <form className="form1" onSubmit={handleForm}>
        <h3>ENTER HERE FOR ADDING NEW TRAIN INFORMATION : </h3>
        <label>Name :        </label>
        <input type="text" value={trainName} placeholder="Enter Train name" onChange={(e)=>setname(e.target.value)}required/><br/>
        <br/>
        <label>Start Time :        </label>
        <input type="time" value={startTime} onChange={(e)=>setstartTime(e.target.value)}required/><br/>
        <br/>
        <label>Source :      </label>
        <input type="text" value={source} placeholder="Enter Source Address" onChange={(e)=>setsourcce(e.target.value)}required/><br/>
        <br/>
        <label>Destination : </label>
        <input type="text" value={destination} placeholder="Enter Destination" onChange={(e)=>setdestination(e.target.value)}required/><br/>
        <br/>
        <button type="submit" >Submit here</button>

    </form>
    </div>
  );
}