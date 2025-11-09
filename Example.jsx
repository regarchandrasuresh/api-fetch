  import React,{useState,useEffect} from "react";
  export default function Example(){
    const[joke,setJoke] = useState("");
    
    const getJoke=()=>{
     fetch("https://official-joke-api.appspot.com/random_joke")
     .then((res)=>res.json())
     .then((data)=>setJoke(`${data.setup} — ${data.punchline}`))
    };
    useEffect(()=>{
      getJoke();
    },[]);
    return(
      <div>
      <h1>{joke}</h1>
      <button onClick={getJoke}>Fetch</button>
      </div>
    )
  }
