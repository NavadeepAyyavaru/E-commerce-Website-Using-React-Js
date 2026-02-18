import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Carousel() {
  const settings = {
    className: "",
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 500, 
    adaptiveHeight: true
  };

  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div>
           <img src="peakpx.jpg" alt="" height={'700px'} width={'100%'} style={{objectFit:'cover',objectPosition:'center'}}/>
        </div>
        <div>
          <img src="peakpx2.jpg" alt="" height={'700px'} width={'100%'}  style={{objectFit:'cover',objectPosition:'bottom'}}/>
        </div>
      </Slider>
    </div>
  );
}

export default Carousel;
