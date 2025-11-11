import React from "react";
import './card.css'

export default function CatgoryCard({image,category,products}){
    return(
        <div className="card">
        <img  src={image} alt="Avatar" style={{width:"70%"}}/>
        <div className="container">
            <h4><b>{category}</b></h4>
            <p>{products}</p>
        </div>
        </div>
    )
}