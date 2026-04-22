import React,{useState,useMemo} from 'react'


function Calculation(){
const[number,setNumber] = useState(0)

const SquaredNumber = useMemo(()=>{
console.log('running expensive calculations')
return number*number
},[number])

return(
    <div>
        <input
        type='number'
        value={number}
        onChange={(e)=>setNumber(parseInt(e.target.value))}
        />


        <p>Result: {SquaredNumber}</p>
    </div>



)

}

export default Calculation;