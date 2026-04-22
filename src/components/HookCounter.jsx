import { useState,useEffect } from "react";

function HookCounter(){
 const [count,setCount]   = useState(0)
 const increment =()=>setCount(prev => prev+1)

 useEffect(()=>{
  document.title =`i clicked button ${count} times `
 },[count])

return(
    <div>
        <p>Count : {count}</p>
        <button onClick={increment}>click here hook</button>
    </div>
)
}

export default HookCounter;