/*import React from "react";
import ReactDOM from "react-dom/client";
const App=()=>{
  return(
    <h1>welcome</h1>
  )
}
const r1=ReactDom.createRoot(document.getElementById('root'))
r1.render(<App/>)*/


/*const Sample = () => {
  const name = "indhu";
  const age = 22;

  return (
    <div>
      <h1>Hello, {name}</h1>
      <p>Your age is: {age}</p>
      <p>Today date is: {new Date().toLocaleDateString()}</p>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Sample />)*/

//function component
/*function Greetings(){
    const name="indhu"
    return(
      <div style={{textAlign:"center",marginTop:"20px",backgroundColor:"pink"}}>
         <h1>Hello,{name}</h1>
         <p>Welcome to functional component</p>
      </div>
    )
}
const r1 = ReactDOM.createRoot(document.getElementById("root"));
r1.render(<Greetings />)*/

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';


const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(
  <React.StrictMode>
     <App/>
  </React.StrictMode>
);




