import React from "react";

import useToggle from './useToggle'

function ToggleComponent (){
const[isLightON, toggleLight] = useToggle(false)
return(
<div>
    <p>The Light is {isLightON ? 'On' : 'OFF'}</p>
    <button onClick={toggleLight}>switch Light</button>
</div>
    
)

}

export default ToggleComponent;