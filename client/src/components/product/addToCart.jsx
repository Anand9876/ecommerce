import './addToCart.css'
import { useState,useEffect } from 'react';

export default function CartPage(){
        const [cartProducts,setCartProducts]=useState([])
        useEffect(()=>{
          const fetchCart=async()=>{
            try{
              const response=await fetch('http://localhost:3002/productCart')
              const data =await response.json()
              setCartProducts(data)
              console.log(data)
              console.log(cartProducts)
            }catch(error){
              console.log("error",error)
            }
          };
          fetchCart();
        },[])
         if (!cartProducts || cartProducts.length === 0) {
        return <div>Your cart is empty.</div>;
    } ;
    const total=cartProducts.reduce((sum,product)=>{
        return sum+product.price
    },0)
    return(
        <div>
        {cartProducts.map(product=>{
            return(<div style={{display:'flex'}}>
            <div className='productlist' style={{display:'flex',flexDirection:'row',gap:'20px'}}>
                <div className='productInCart'>
                    <img src={product.thumbnail}width={'250px'}></img>
                    <div className='productInCartDetails'>
                        <h1 style={{color:'black'}}>{product.title}</h1>
                        <h6>About:{product.description}</h6>
                        <h6>Brand:{product.brand}</h6>
                        <h6>Price:${product.price}</h6>
                        <h6>{product.category}</h6>
                        <p>{product.tags} </p>
                        <h6>{product.warrantyInformation}</h6>
                        <h6>{product.returnPolicy}</h6>
                        <h6>{product.shippingInformation}</h6>
                    </div>

                </div>

            </div>

            
        </div>
        )})
        
        }
                        <h1 style={{color:'black'}}>Order Summary</h1>
        {cartProducts.map(product=>{
            return(
                    <div className='orderSummary'>

                <div className='productInOrder'>
                    <div className='productInCart'>
                    <img src={product.thumbnail} width={'250px'}></img>
                    <div className='productInCartDetails'>
                        <h1>{product.title}</h1>
                        <h6>{product.description}</h6>
                        <h6>{product.price}</h6>

                    </div>
                    </div>

                </div>
            </div>
            )})
        }
        <h2 style={{color:'black'}}>Total:${total}</h2>
        </div>
    )
}