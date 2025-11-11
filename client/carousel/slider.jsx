import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import groceries_img from '../src/assets/groceries.jpg';
import Electronics_img from '../src/assets/electronics.jpg';
import Clothing_img from '../src/assets/clothing.jpg';
import Shoes_img from '../src/assets/shoes.jpg';

export default function SimpleSlider() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <div style={{overflow:"hidden"}}>
    <Slider {...settings} style={{width:"100%",justifyContent:"center",alignItems:"center"}}>
      <div style={{display:"flex",justifyContent:"center",alignItems:"center",height:"300px"}}>
        <img src={groceries_img} style={{width:"60%",height:"60%",marginLeft:"200px"}}/>
      </div >
      <div style={{display:"flex",justifyContent:"center",alignItems:"center",height:"300px"}}>
        <img src={Electronics_img} style={{width:"60%",height:"60%",marginLeft:"200px"}}/>
      </div>
      <div style={{display:"flex",justifyContent:"center",alignItems:"center",height:"300px"}}>
        <img src={Clothing_img} style={{width:"60%",height:"60%",marginLeft:"200px"}}/>
      </div>
      <div style={{display:"flex",justifyContent:"center",alignItems:"center",height:"300px"}}>
        <img src={Shoes_img} style={{width:"60%",height:"60%",marginLeft:"200px"}} />
      </div>
    </Slider>
    </div>
  );
}