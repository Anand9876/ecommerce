import React, { use, useEffect, useState } from 'react';
import beauty_icon from '../assets/Beauty_icon.jpg'
import './home.css'
import myImage from '../assets/title.png'; 
import SimpleSlider from '../../carousel/slider';
import CatgoryCard from './categoryCard';
import electronics_icon from "../assets/electronics_icon.jpg"
import groceries_icon from "../assets/groceries_icon.jpg"
import clothing_icon from "../assets/clothing_icon.png"
import shoes_icon from "../assets/shoes_icon.png"
import ProductCard from './productCard';

function HomeScreen() {
    const [category,setCategory]=useState("");
    const [storeProducts,setStoreProducts]=useState([]);
    const [searchedProducts,setSearchedProducts]=useState([]);
    useEffect(()=>{
      const fetchProducts=async()=>{
        try{
          const response=await fetch('http://localhost:3002/getProducts')
          const data =await response.json()
          setStoreProducts(data[0].products)
          console.log(data[0].products[0].title)
           data[0].products.forEach(product => {
                console.log(product.category);
            });
        }catch(error){
          console.log("error",error)
        }
      };
      fetchProducts();
    },[]);
      const search_Products=()=>{
        const s_products=storeProducts.filter(product=>{
          return product.category.includes(category)
        });
        setSearchedProducts(s_products);
      };


    const handleSubmit=(e)=>{
        setCategory(e);
        console.log(category)
    }

  return (
    <div className="image-container">
      
      <img 
        src={myImage} 
        alt="A descriptive alt text" 
        className="top-left-image" 
      />
 <div style={{ position: 'absolute', top: 20, left: 600, display: 'flex', alignItems: 'center', gap: '10px' }}>
      <input value={category} style={{width:340,height:30}} onChange={(e)=>{
        handleSubmit(e.target.value)
      }}></input>
      <select value={category} onChange={(e)=>{
        setCategory(e.target.value)
      }} style={{height:35}}>
        <option>beauty</option>
        <option>fragrances</option>
        <option>groceries</option>
        <option>home-decoration</option>
        <option>kitchen-accessories</option>
        <option>laptops</option>
        <option>mens-shirts</option>
        <option>mens-shoes</option>
        <option>mens-watches</option>
        <option>mobile-accessories</option>
        <option>furniture</option>
      </select>
      <button onClick={search_Products}>Search</button>
              </div>
      <SimpleSlider/>
      <h1>Categories</h1>
      <div style={{display:'flex',justifyContent:'center',gap:'20px',backgroundColor:'violet'}}>
              <CatgoryCard image={electronics_icon} category={"Electronics"} products={"Laptops,MobilePhones,HeadPhones"}></CatgoryCard>
              <CatgoryCard image={groceries_icon} category={"Groceries"} products={"Household Supplies,Perosnal Care,Pet Supplies,Baby Items"}></CatgoryCard>
              <CatgoryCard image={clothing_icon} category={"Clothing"} products={"Outwear ,main garments ,under garments ,accessories ,sleepwear ,activewear"}></CatgoryCard>
              <CatgoryCard image={shoes_icon} category={"Shoes"} products={"Formal shoes ,Casual Shoes ,Boots ,Sandals ,Heels"}></CatgoryCard>
              <CatgoryCard image={beauty_icon} category={"Beauty"} products={"Mascara,eyeshadow shades"}></CatgoryCard>
      </div>
            <h1>Products</h1>
      <div style={{display:'flex',justifyContent:'center',gap:'20px',flexWrap:'wrap'}}>
        {storeProducts&&storeProducts.length>1&&storeProducts.map(product=>{
          return <ProductCard key={product.id} product={product}/>
        })}
        
      </div>
<div>
          <h1>Searched Products</h1>
          <div style={{display:'flex', justifyContent:'center', gap:'20px', flexWrap:'wrap'}}>
        {searchedProducts&&searchedProducts.length>1&&searchedProducts.map(product=>{
          return <ProductCard key={product.id} product={product}/>
        })}
        </div>
      </div>

    </div>
  );
}

export default HomeScreen;