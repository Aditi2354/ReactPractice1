import React from "react";

function Parent(){
    // my parent component that holds the message an pass it down 
   const message ="Hello I am Don" 
   
   return(
    <div>
     <Child  message={message}/>

    </div>
   )
}

function Child({message}){
return (
    <div>
        <GrandChild message={message}/>
    </div>
)
}


function GrandChild({message}){
return (
    <div>
        <p>message : {message}</p>
    </div>
)
}

export default Parent