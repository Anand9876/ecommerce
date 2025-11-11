import React from "react";
import './productCard.css';
import { useNavigate } from "react-router-dom";
import Product from "./product/Productpage";

export default function ProductCard({product}){
    const navigate=useNavigate();
    const gotoProduct=()=>{
        fetch('http://localhost:3002/postProduct',{
            method:'POST',
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify(product)
        })
        console.log(product);
        navigate('/productPage');
        //console.log(product.category)
    }

    return(
        <button onClick={gotoProduct}>
        <div className="card">
        <img  src={product.thumbnail} alt={product.title} style={{width:"60%"}}/>
        <div className="container">
            <h3 style={{color:'orange'}}>{product.title}</h3>
            <h4><b>{product.category}</b></h4>
            <p>Price:${product.price}</p>
        </div>
        </div>
        </button>
    )
}