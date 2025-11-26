
import React, {useState} from "react";
import ProductItem from "./ProductItem"
const Props=()=>{
    let[product, setproduct]=useState({
        name:"iphone",
        price:20000,
        description:"8GB RAM with 128GB",
    });
    return(
        <div>
            <h1>welcome to my shop</h1>
            <ProductItem product={product}/>
        </div>
    )
};//props shop

export default Props;