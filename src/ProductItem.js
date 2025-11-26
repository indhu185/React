//parent component to transfer child component using props

import React from 'react'
const ProductItem =/*(props)*/({product})=>{
   // console.log(props)
     //destructuring
        // let{product}=props
     console.log(product);
    return(
        <div>
            <h1>
               displaying product item 
            </h1>
            <section>
                <h3>{product.name}</h3>
                <p>{product.price  }</p>
                <p>{product.description}</p>
            </section>
        </div>
    )
}
export default ProductItem;