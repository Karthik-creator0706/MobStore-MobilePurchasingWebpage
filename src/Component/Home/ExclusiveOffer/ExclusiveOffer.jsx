import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from 'react-router-dom'

import ExclusiveOfferData from "../../../Data/ExclusiveOffer/ExclusiveOffer";
import SectionHead from "../SectionHead";
import { PrevArrow, NextArrow } from "../SliderArrows";

function ExclusiveOffer() {
  return (
    <section className="homeSection homeBanner">
      <SectionHead
        eyebrow="Limited time"
        title="Exclusive Offers"
        subtitle="Bank offers and launch deals you won't find anywhere else."
      />
      <Slider autoplay autoplaySpeed={4000} speed={600} dots prevArrow={<PrevArrow />} nextArrow={<NextArrow />}>
        {ExclusiveOfferData.map((item) => (
          <div key={item}>
            <Link to="/Shop"><img src={item} alt="Exclusive offer" /></Link>
          </div>
        ))}
      </Slider>
    </section>
  );
}

export default ExclusiveOffer;
