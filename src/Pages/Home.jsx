import React from "react";
import "../Component/Home/Home.css";
import HomeHero from "../Component/Home/HomeHero/HomeHero.jsx";
import Service from "../Component/Home/Service/Service";
import ExclusiveOffer from "../Component/Home/ExclusiveOffer/ExclusiveOffer";
import AppleAtMob from "../Component/Home/AppleAtMob/AppleAtMob.jsx";
import FreshArrivals from "../Component/Home/FreshArrivals/FreshArrivals.jsx";
import UpcomingLaunch from "../Component/Home/UpcomingLaunch/UpcomingLaunch.jsx";
import HomeCategory from "../Component/Home/HomeCategory/HomeCategory.jsx";
import Products from '../Component/Home/Products/Products.jsx'
import HomeAccessories from '../Component/Home/HomeAccessories/HomeAccessories.jsx'
import BrandMarquee from '../Component/Home/BrandMarquee/BrandMarquee.jsx'
import DailyPicks from '../Component/Home/DailyPicks/DailyPicks.jsx'

function Home() {
  return (
    <main className="homePage">
      <HomeHero />
      <BrandMarquee />
      <Service />
      <UpcomingLaunch />
      <HomeCategory />
      <DailyPicks />
      <FreshArrivals />
      <Products />
      <HomeAccessories />
      <ExclusiveOffer />
      <AppleAtMob />
    </main>
  );
};

export default Home;
