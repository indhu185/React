import React from 'react'
import Header from "./Header"
import Content from './Content';
import Footer from './Footer'


function App(){
   let user="indhu"
    return(
     <div>
        <Header  user={user}/>
        <Content/>
        <Footer  user="dhanu"/>
      
     </div>
   );

}
export default App; 



