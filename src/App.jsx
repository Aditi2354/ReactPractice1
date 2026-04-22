import React,{ useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

import Greeting from './components/Greeting'
import Parent from './components/Parent'
import Context from './components/Context'
import HookCounter from './components/HookCounter'
import Calculation from './components/Calculation'
import Callback from  './components/Callback'
import Toggle from './components/Toggle'
function App() {
  
 const[count,setCount]= useState(0)
 const [message ,setMessage]=useState('Hello Aditi')
 const increment = () => setCount(prev => prev+1)
 const decrement = () => setCount(prev => prev > 0 ? prev-1 : 0)
 const update = () => setMessage('welcome to shriffle Technology')
 
  return (
    <div >
    <h2>count: {count}</h2>
    <button onClick={increment}>Increment</button>
    <button onClick={decrement}>Decrement</button>
    <h2>{message}</h2>
    <button onClick={update}>click me</button>
    <Greeting message="Miss Aditi Kesharwani"/>
    <div>
      <Parent />
    </div>
    <br></br>
    <div>
      <Context/>
    </div>
    <div>
      <HookCounter/>
    </div>
    <br></br>
    <br></br>
    <div>
      <Calculation/>
    </div>
    <br></br>
    <div>
      <Callback/>
    </div>

    <br></br>
    <div>
      <Toggle/>
    </div>
    </div>

    
  )
}

// export default App
export default App