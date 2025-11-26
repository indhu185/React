//usestate 
import React, {useState} from 'react'
const Counter=()=>{
    //let count=0;  
    let arr1=[1,()=>{}]  
    let [a,b]=arr1
   let [count,setCount] = useState(0)
   //console.log(useState(0));
function handleIncrease(){
    setCount(count+1)
}
function handleDecrease(){
    setCount(count-1)
}
   return(
       <div>
          <h1>counter App-{count}</h1>
          <button onClick={handleIncrease}>Increase</button>
          <button onClick={handleDecrease}>Decrease=</button>
       </div>
   )
}
export default Counter;