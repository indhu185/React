 import React from 'react'
 const Footer=()=>{
    const Year=new Date();
    return(
        <footer>
            copyright &copy;{Year.getFullYear()}
        </footer>
    )
}
export default Footer;  

//clas component 
/* import React from 'react'
class  Footer extends React.Component{
    render(){
        console.log(this.props);
        return(
            <footer> copyright &copy;</footer>
        )
    }
}
export default Footer;
 */