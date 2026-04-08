import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./UpcomingLaunch.css";
import {Link} from 'react-router-dom'

import UpcomingLaunchData from "../../../Data/UpcomingLaunch/UpcomingLaunch";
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

function UpcomingLaunch() {
  return (
    <div className="slider-contain">
      <h2 className="launch">Upcoming-Launch</h2>
      <Slider autoplay autoplaySpeed={3000} prevArrow={<PreviousBtn />} nextArrow={<NextBtn />}>
        {UpcomingLaunchData.map((item) => (
          <div >
            <Link to='/Shop6'><img src={item} alt="" className="launch1" /></Link>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default UpcomingLaunch;
