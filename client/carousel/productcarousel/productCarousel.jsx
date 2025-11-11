import React, { Component } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function ProductCarousel({images}) {
  const settings = {
    dots: true,
    lazyLoad: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: 2
  };
  return (
      <Slider {...settings} style={{width:"70%",justifyContent:"center",alignItems:"center",margin:40}}>
                 {
                images.map((img,index)=>{
                    return <img key={index} src={img} width={'200px'}/>
                    
                })
            }
      </Slider>
  );
}

export default ProductCarousel;
