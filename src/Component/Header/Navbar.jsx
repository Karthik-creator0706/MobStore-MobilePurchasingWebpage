import React from 'react'
import { Link } from 'react-router-dom';
import './Navbar.css';
import Logo1 from "../../Assets/Logo/Logo_1.jpg";
import { IoSearch } from "react-icons/io5";
import { VscAccount } from "react-icons/vsc";
import { BsCart2 } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import { PiToggleLeftDuotone } from "react-icons/pi";
import { useSelector } from 'react-redux';

function Header() {
  const products = useSelector(state=>state.cart.products)
  return (
    <nav>
      <div className='nav'>
        <li className='nav1'><Link to="/" className='bar1'><img src={Logo1} alt="Logo" className='navimg' /></Link></li>
        <li className='nav2'><Link to="/" className='bar2'>HOME</Link></li>
        <li className='nav3'><Link to="/Shop" className='bar3'>SHOP</Link></li>
        <li className='nav4'><Link to="/Categories" className='bar4'>CATEGORIES</Link></li>
        <li className='nav5'><Link to="/About" className='bar5'>ABOUT</Link></li>
        <li className='nav6'><Link to="/Contact" className='bar6'>CONTACT</Link></li>
        <li className='nav7'><Link to="/Search" className='bar7'><IoSearch /></Link></li>
        <li className='nav8'><Link to="/Login" className='bar8'><VscAccount /></Link></li>
        <li className='nav9'><Link to="/Cart" className='bar9'><BsCart2 className='add1'/>{products.length>0 && (<span className='add2'> {products.length}</span>)}</Link></li>
        <li className='nav10'><Link to="/WhishList" className='bar10'><FaRegHeart /></Link></li>
        <li className='nav11'><Link className='bar11'><PiToggleLeftDuotone /></Link></li>
      </div>
    </nav>
  )
}

export default Header;