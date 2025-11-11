import './Product.css';
import { useState,useEffect } from 'react';
import ProductCarousel from '../../../carousel/productcarousel/productCarousel';

export default function Product(){
    const [product,setProduct] =useState({})
    useEffect(()=>{
        const fetchProduct=async()=>{
            try{
                const response=await fetch('http://localhost:3002/postProduct')
                const data =await response.json();
                setProduct(data)
                console.log(data)
            }
            catch(error){
                console.log("error",error)
            }
        };
        fetchProduct();
    },[])
        if (!product || !product.images) {
        return <div>Loading product details...</div>;
    }
            function Register(){
        fetch('http://localhost:3002/productCart',{
          method:'POST',
          headers:{
            "Content-Type":"application/json",
          },
          body:JSON.stringify(product)
        })
        alert('Product is added to cart')
      }
    return(

        <div className='Product-page' style={{display:'flex',flexDirection:'row',justifyContent:'flex-start',alignItems:'flex-start'}}>
            <div className='productImages'>
                <ProductCarousel images={product.images}></ProductCarousel>
            </div>

            <div className='productInfo'>
                <div style={{display:'flex',flexDirection:'column',gap:5}}>
            <h1>{product.title}</h1>
            <h3>Price:${product.price}</h3>
            <h4>{product.category}</h4>
            <p>{product.description}</p>

                </div>
                <button className='' onClick={Register}>Add to cart</button>

            </div>

        </div>
    )
}