import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight, FiTarget, FiEye, FiAward, FiTag, FiHeart, FiTruck, FiHeadphones, FiShield, FiLock, FiMapPin,
} from "react-icons/fi";

import productsData from "../../Data/Products/products";
import { brandLabel, shopBrandUrl } from "../../Data/Products/brands";
import { brandLogos, logoZoom } from "../../Data/Products/brandLogos";
import { BRANDS } from "../Shop/shopFiltering";
import "./Aboutpage.css";

import storeImage from "../../Assets/About/storefront.webp";
import companyImage from "../../Assets/About/manager_1.jpg";

const stats = [
  { value: `${productsData.length}+`, label: "Phones in store" },
  { value: BRANDS.length, label: "Top brands" },
  { value: "24/7", label: "Customer support" },
  { value: "30-day", label: "Money back guarantee" },
];

const values = [
  { Icon: FiAward, title: "Quality first", text: "Every device is researched, reviewed and handpicked before it reaches you." },
  { Icon: FiTag, title: "Honest prices", text: "The best phones at fair prices, for every budget — no hidden surprises." },
  { Icon: FiHeart, title: "Real care", text: "We help you choose the phone that fits your life, not just the most expensive one." },
];

const promises = [
  { Icon: FiTruck, title: "Fast & free delivery", text: "Free delivery for all orders over ₹10,000" },
  { Icon: FiHeadphones, title: "24/7 customer support", text: "Friendly support, any time you need it" },
  { Icon: FiShield, title: "Money back guarantee", text: "We return money within 30 days" },
  { Icon: FiLock, title: "Secure payments", text: "UPI, cards and net banking, fully protected" },
];

function AboutPage() {
  return (
    <div className="aboutPage">
      {/* ---------- hero ---------- */}
      <section className="abHero">
        <div className="abHeroText">
          <span className="abEyebrow">About Mob_Store</span>
          <h1>
            Bringing the best phones <span className="abGradient">closer to everyone.</span>
          </h1>
          <p>
            What started as a simple dream has grown into a trusted space for mobile lovers — helping people choose
            the right smartphone for their lifestyle and their budget.
          </p>
          <div className="abCtas">
            <Link to="/Shop" className="abBtn abBtnPrimary">Shop phones <FiArrowRight /></Link>
            <Link to="/Contact" className="abBtn abBtnGhost">Contact us</Link>
          </div>
        </div>
        <div className="abHeroMedia">
          <img src={storeImage} alt="The Mob_Store shop front" />
          <Link to="/Contact" className="abHeroBadge"><FiMapPin /> Visit our store</Link>
        </div>
      </section>

      {/* ---------- numbers ---------- */}
      <ul className="abStats">
        {stats.map((s) => (
          <li key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>

      {/* ---------- story ---------- */}
      <section className="abStory">
        <div className="abSectionHead">
          <span className="abEyebrow">Our story</span>
          <h2>Every phone tells a story</h2>
        </div>
        <div className="abStoryText">
          <p>
            Our journey started with a simple dream — to bring the best mobile technology closer to everyone. We saw
            how fast the digital world was changing and wanted to make sure no one was left behind. What started as a
            small idea has now grown into a trusted space for mobile lovers.
          </p>
          <p>
            We believe that every phone tells a story. It connects people, captures memories and helps them create
            something new every single day. That belief pushes us to offer only the best — our team researches,
            reviews and handpicks each device that reaches you.
          </p>
          <p>
            As technology keeps evolving, so do we. We stay on top of the latest trends, designs and innovations, so
            you always get the newest and most reliable products. Today we're more than a mobile store — we're a part
            of your everyday life.
          </p>
        </div>
      </section>

      {/* ---------- mission, vision, values ---------- */}
      <section className="abPurpose">
        <article className="abPurposeCard">
          <span className="abIcon"><FiTarget /></span>
          <h3>Our mission</h3>
          <p>
            To make advanced mobile technology accessible to everyone — the best quality smartphones at honest prices,
            with a smooth and trustworthy shopping experience.
          </p>
        </article>
        <article className="abPurposeCard">
          <span className="abIcon"><FiEye /></span>
          <h3>Our vision</h3>
          <p>
            To become the trusted destination for every mobile enthusiast — making every connection smarter, every
            purchase simpler and every customer happier.
          </p>
        </article>
      </section>

      <ul className="abValues">
        {values.map(({ Icon, title, text }) => (
          <li key={title}>
            <Icon />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* ---------- the company ---------- */}
      <section className="abCompany">
        <div className="abCompanyMedia">
          <img src={companyImage} alt="At the Mob_Store office" />
        </div>
        <div className="abCompanyText">
          <span className="abEyebrow">The company</span>
          <h2>Built on passion, trust and innovation</h2>
          <p>
            Mob_Store is a modern mobile retail brand. We specialise in the latest smartphones from the world's top
            brands, matched to every lifestyle. With a focus on quality and customer satisfaction, we keep growing as a
            reliable name in mobile — connecting people to technology that makes life simpler and smarter.
          </p>
          <ul className="abPromises">
            {promises.map(({ Icon, title, text }) => (
              <li key={title}>
                <span className="abIcon small"><Icon /></span>
                <div>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- brands ---------- */}
      <section className="abBrands">
        <div className="abSectionHead center">
          <span className="abEyebrow">Our partners</span>
          <h2>Brands we carry</h2>
          <p>Phones from {BRANDS.length} of the world's top brands, all in one place.</p>
        </div>
        <div className="abBrandGrid">
          {BRANDS.map((brand) => (
            <Link to={shopBrandUrl(brand)} className="abBrand" key={brand} aria-label={`Shop ${brandLabel(brand)}`}>
              {brandLogos[brand]
                ? <img src={brandLogos[brand]} alt="" style={{ "--zoom": logoZoom[brand] || 1 }} />
                : <span className="abBrandWord">{brandLabel(brand)}</span>}
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- call to action ---------- */}
      <section className="abCta">
        <div>
          <h2>Ready to find your next phone?</h2>
          <p>Browse {productsData.length}+ phones, compare specs and get free delivery on every phone.</p>
        </div>
        <div className="abCtas">
          <Link to="/Shop" className="abBtn abBtnLight">Start shopping <FiArrowRight /></Link>
          <Link to="/Categories" className="abBtn abBtnOutline">Browse categories</Link>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
