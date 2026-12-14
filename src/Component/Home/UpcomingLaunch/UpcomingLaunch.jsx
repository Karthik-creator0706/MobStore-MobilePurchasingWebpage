import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from 'react-router-dom'

import UpcomingLaunchData from "../../../Data/UpcomingLaunch/UpcomingLaunch";
import SectionHead from "../SectionHead";
import { PrevArrow, NextArrow } from "../SliderArrows";

function UpcomingLaunch() {
  return (
    <section className="homeSection homeBanner">
      <SectionHead
        eyebrow="Coming soon"
        title="Upcoming Launches"
        subtitle="Be the first to get the newest phones from the biggest brands."
        linkTo="/Shop"
        linkLabel="Shop all"
      />
      <Slider fade autoplay autoplaySpeed={4000} speed={700} dots prevArrow={<PrevArrow />} nextArrow={<NextArrow />}>
        {UpcomingLaunchData.map((item) => (
          <div key={item}>
            <Link to='/Shop?sort=newest'><img src={item} alt="Upcoming launch" /></Link>
          </div>
        ))}
      </Slider>
    </section>
  );
}

export default UpcomingLaunch;
