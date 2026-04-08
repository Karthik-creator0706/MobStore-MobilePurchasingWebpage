import React from 'react'
import './Aboutpage.css'

import About1 from "../../Assets/About/about_1.jpg"
import Manager1 from '../../Assets/About/manager_1.jpg'

import Service from '../Home/Service/Service'

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

import brand1 from "../../Assets/Swiper/Samsung.jpg";
import brand2 from "../../Assets/Swiper/Vivo.jpg";
import brand3 from "../../Assets/Swiper/iphone.jpg";
import brand4 from "../../Assets/Swiper/iqoo.jpg";
import brand5 from "../../Assets/Swiper/oneplus.jpg";
import brand6 from "../../Assets/Swiper/oppo.jpg";
import brand7 from "../../Assets/Swiper/realme.jpg";



function Aboutpage() {
  return (
    <>
      <div className='about'>
        <div className='about1'>
          <h2 className='ab1'>About Mob_Store</h2>
          <img src={About1} alt="About1" className='ab2' />
        </div>

        <div className='about2'>
          <h2 className='ab3'>Our Story</h2>
          <p className='ab4'>Our journey started with a simple dream — to bring the best mobile technology closer to everyone. We saw how fast the digital world was changing and wanted to make sure no one was left behind. That’s how our story began.What started as a small idea has now grown into a trusted space for mobile lovers. We began by helping customers choose the right smartphone for their lifestyle — something that fits both their needs and their budget.</p>
          <p className='ab5'>We believe that every phone tells a story. It connects people, captures memories, and helps them create something new every single day. That belief pushes us to offer only the best.Our team works tirelessly to research, review, and handpick each device that reaches you. Quality and performance are at the heart of everything we do — because we know how much your phone means to you.As technology continues to evolve, so do we. We keep upgrading ourselves with the latest trends, designs, and innovations, ensuring that you always get the newest and most reliable products.Today, we’re more than just a mobile store — we’re a part of your everyday life. Our goal is to keep you connected, inspired, and one step ahead in this fast-moving digital world.</p>
        </div>
        <div className='content1'>
          <div className='about3'>
            <h2 className='ab6'>Our Mission</h2>
            <p className='ab7'>Our mission is to make advanced mobile technology accessible to everyone. We aim to deliver the best quality smartphones at honest prices while ensuring a smooth and trustworthy shopping experience. Through innovation, reliability, and care, we strive to connect people with technology that truly enhances their everyday lives.</p>
          </div>
          <div className='about4'>
            <h2 className='ab8'>Our Vision</h2>
            <p className='ab9'>Our vision is to become a trusted destination for every mobile enthusiast by blending innovation, affordability, and customer satisfaction. We aim to redefine the way people experience technology — making every connection smarter, every purchase simpler, and every customer happier.</p>
          </div>
        </div>

        <div className='about5'>
          <div className='abouta'>
            <img src={Manager1} alt="" className='ab10' />
          </div>
          <div className='aboutb'>
            <h2 className='ab11'>The Company</h2>
            <p className='ab12'>Mob_Store is a modern mobile retail brand built with passion, trust, and innovation. We specialize in providing the latest smartphones, accessories, and tech solutions that match every lifestyle. With a focus on quality and customer satisfaction, our company continues to grow as a reliable name in the mobile industry — connecting people to technology that makes life simpler and smarter.</p>
          </div>
        </div>
      </div>
      <Service />

      <div className="companyPartners">
        <h5>Company Partners</h5>


        <Swiper
          slidesPerView={1}
          loop={true}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 5,
            },

            768: {
              slidesPerView: 4,
              spaceBetween: 40,
            },

            1024: {
              slidesPerView: 5,
              spaceBetween: 50,
            },
          }}
          spaceBetween={10}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[Autoplay]}
        >
          <SwiperSlide>
            <div className="aboutBrands">
              <img src={brand1} alt="Samsung" className='img1' />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="aboutBrands">
              <img src={brand2} alt="Vivo" className='img2' />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="aboutBrands">
              <img src={brand3} alt="IPhone" className='img3' />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="aboutBrands">
              <img src={brand4} alt="IQOO" className='img4' />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="aboutBrands">
              <img src={brand5} alt="Oneplus" className='img5' />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="aboutBrands">
              <img src={brand6} alt="Oppo" className='img6' />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="aboutBrands">
              <img src={brand7} alt="Realme" className='img7' />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </>
  )
}

export default Aboutpage;