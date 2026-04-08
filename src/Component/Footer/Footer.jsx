import React from 'react';
import "./Footer.css";
import { Link } from "react-router-dom";
import { useState } from 'react';

import Logo1 from "../../Assets/Logo/Logo_1.jpg"
import PaymentIcon from "../../Assets/paymentIcon.png"

import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaYoutube } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { FaRegCopyright } from "react-icons/fa";

function Footer() {
    const [Email, SetEmail] = useState("");

    const handleSubscribe = (e) => {
        e.preventDefault();
        alert("Subscribed Successfully");
    };

    return (
        <footer>
            <div className='footer'>
                <div className='footer1'>
                    <li><Link to="/" className='footcol1'><img src={Logo1} alt="" className='footimg1' /></Link></li>
                    <div className='rel'>
                        <li><p className='footcol2'>143, 2<sup>nd</sup> Cross Street,T-Nagar</p></li>
                        <li><p className='footcol3'>Chennai,TN,IND</p></li>
                        <li><p className='footcol4'>Mob_Store@Gmail.com</p></li>
                        <li><p className='footcol5'>+91-7777766666</p></li>
                        <div className='footrow1'>
                            <li><Link to="" className='footimg2'><FaFacebook /></Link></li>
                            <li><Link to="" className='footimg3'><FaTwitter /></Link></li>
                            <li><Link to="" className='footimg4'><AiFillInstagram /></Link></li>
                            <li><Link to="" className='footimg5'><FaYoutube /></Link></li>
                            <li><Link to="" className='footimg6'><FaPinterest /></Link></li>
                        </div>
                    </div>
                </div>

                <div className='footer2'>
                    <li><h5 className='foothead1'>COMPANY</h5></li>
                    <li className='col'><Link to="/About" className='footcol6'>About Us</Link></li>
                    <li className='col'><Link to="" className='footcol6'>Career</Link></li>
                    <li className='col'><Link to="" className='footcol6'>Affilates</Link></li>
                    <li className='col'><Link to="" className='footcol6'>Blog</Link></li>
                    <li className='col'><Link to="/Contact" className='footcol6'>Contact Us</Link></li>
                </div>

                <div className='footer3'>
                    <li><h5 className='foothead2'>BRAND</h5></li>
                    <li className='col'><Link to="/Shop2" className='footcol6'>Samsung</Link></li>
                    <li className='col'><Link to="/Shop1" className='footcol6'>I-phone</Link></li>
                    <li className='col'><Link to="/Shop3" className='footcol6'>Vivo</Link></li>
                    <li className='col'><Link to="/Shop4" className='footcol6'>Oneplus</Link></li>
                    <li className='col'><Link to="/Shop6" className='footcol6'>Oppo</Link></li>
                    <li className='col'><Link to="/Shop" className='footcol6'>Shop All</Link></li>
                </div>

                <div className='footer4'>
                    <li><h5 className='foothead3'>HELP</h5></li>
                    <li className='col'><Link to="" className='footcol6'>Customer Service</Link></li>
                    <li className='col'><Link to="/LoginPage" className='footcol6'>My Account</Link></li>
                    <li className='col'><Link to="" className='footcol6'>Legal & Privacy</Link></li>
                    <li className='col'><Link to="/Contact" className='footcol6'>Contact</Link></li>
                    <li className='col'><Link to="" className='footcol6'>Gift Card</Link></li>
                    <li className='col'><Link to="" className='footcol6'>Find a store</Link></li>

                </div>

                <div className='footer5' onSubmit={handleSubscribe}>
                    <li><h5 className='foothead4'>SUBCRIBE</h5></li>
                    <li><p className='footcol7'>Be the first to get the latest news about</p></li>
                    <li><p className='footcol8'>Smartphones,trends and much more!</p></li>
                    <form className='footrow2'>
                        <input type="email" placeholder="Your email address" required className='footcol9' value={Email} onChange={(e) => SetEmail(e.target.value)} />
                        <button type="submit" className='footcol10'>Join</button>
                    </form>
                    <li><p className='footcol11'>Secure Payments</p></li>
                    <li><img src={PaymentIcon} alt="PaymentIcon" className='footimg7' /></li>
                </div>

                <div className='footer6'>
                    <li className='footcol12'></li>
                    <li><span className='footcol14'><FaRegCopyright /></span></li>
                    <li><p className='footcol13'>2025 Mob_Store. All Rights Reserved  | Made By <span className='color'>Karthikeyaan</span></p></li>
                    <div className='footrow3'>
                        <li><p className='footcol15'>Language</p></li>
                        <select name="language" id="lan">
                            <option value="english">United States | English</option>
                            <option value="Hindi">Hindi</option>
                            <option value="Germany">Germany</option>
                            <option value="French">French</option>
                        </select>
                        <li><p className='footcol16'>Currency</p></li>
                        <select name="currency" id="cur">
                            <option value="USD">$ USD</option>
                            <option value="INR">₹ INR</option>
                            <option value="EUR">€ EUR</option>
                            <option value="GBP">£ GBP</option>
                        </select>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer;