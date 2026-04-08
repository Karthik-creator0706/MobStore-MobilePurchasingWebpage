import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./ExclusiveOffer.css";
import {Link} from 'react-router-dom'

import ExclusiveOfferData from "../../../Data/ExclusiveOffer/ExclusiveOffer";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const PreviousBtn =(props)=>{
  console.log(props);
  const {className,onClick}=props;
  return(
    <div className={className} onClick={onClick}>
      <ArrowBackIosIcon style={{color:'black', fontSize:'30px'}}/>
    </div>
  )
}

const NextBtn =(props)=>{
  const {className,onClick}=props;
  return(
    <div className={className} onClick={onClick}>
      <ArrowForwardIosIcon style={{color:'black', fontSize:'30px'}}/>
    </div>
  )
}

function ExclusiveOffer() {
  return (
    <div className="slider-container">
      <h2 className="offer">Exclusive-Offer's</h2>
      <Slider autoplay autoplaySpeed={3000} prevArrow={<PreviousBtn />} nextArrow={<NextBtn />}>
        {ExclusiveOfferData.map((item) => (
          <div>
            <Link to="/Shop2"><img src={item} alt="" className="offer1" /></Link>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default ExclusiveOffer;
