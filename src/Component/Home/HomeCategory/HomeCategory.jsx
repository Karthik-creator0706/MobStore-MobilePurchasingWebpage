import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import "./HomeCategory.css";

import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import image1 from "../../../Assets/HomeCategory/Apple.jpg";
import image2 from "../../../Assets/HomeCategory/Oneplus.jpg";
import image3 from "../../../Assets/HomeCategory/Oppo.jpg";
import image4 from "../../../Assets/HomeCategory/Vivo.jpg";
import image5 from '../../../Assets/HomeCategory/Realme.jpg';
import image6 from '../../../Assets/HomeCategory/Samsung.jpg';
import image7 from '../../../Assets/HomeCategory/Xiaomi.jpg';

const PreviousBtn = (props) => {
  console.log(props);
  const { className, onClick } = props;
  return (
    <div className={className} onClick={onClick}>
      <ArrowBackIosIcon style={{ color: "black", fontSize: "30px" }} />
    </div>
  );
};

const NextBtn = (props) => {
  const { className, onClick } = props;
  return (
    <div className={className} onClick={onClick}>
      <ArrowForwardIosIcon style={{ color: "black", fontSize: "30px" }} />
    </div>
  );
};

function HomeCategory() {
  var settings = {
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <>
      <div className="slider">
        <h2 className="cat1">Brands</h2>
        <Slider
          prevArrow={<PreviousBtn />}
          nextArrow={<NextBtn />}
          {...settings}
        >
          <div>
            <Link to='/Shop1'>
              <img src={image1} alt="" className="cat" />
            </Link>
          </div>
          <div>
            <Link to='/Shop4'>
              <img src={image2} alt="" className="cat" />
            </Link>
          </div>
          <div>
            <Link to='/Shop6'>
              <img src={image3} alt="" className="cat" />
            </Link>
          </div>
          <div>
            <Link to='/Shop3'>
              <img src={image4} alt="" className="cat" />
            </Link>
          </div>
          <div>
            <Link to='/Shop7'>
              <img src={image5} alt="" className="cat" />
            </Link>
          </div>
          <div>
            <Link to='/Shop2'>
              <img src={image6} alt="" className="cat" />
            </Link>
          </div>
          <div>
            <Link to='/Shop5'>
              <img src={image7} alt="" className="cat" />
            </Link>
          </div>
        </Slider>
      </div>
    </>
  );
}

export default HomeCategory;
