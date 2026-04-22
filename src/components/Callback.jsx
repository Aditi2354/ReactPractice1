import React,{useState, useCallback} from 'react'

const ChildComponent = React.memo(({handleClick})=>{
    console.log('child component rendered')
    return (
        <button onClick={handleClick}>Click me Now</button>
    )
})


const ParentComponent=()=>{
const[count,setCount] = useState(0)

const increment =useCallback(()=>{
    setCount(c => c+1)
},[])

return(
    <div>
        <ChildComponent handleClick={increment}/>
        <p>count : {count}</p>
    </div>
)
}

export default ParentComponent;