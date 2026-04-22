import { useState } from "react";

function useToggle (initialvalues=false){
    const[value,setValue] =useState(initialvalues)
    const toggle =()=>{
        setValue(prev => !prev)
    }
    return [value,toggle]
}

export default useToggle;