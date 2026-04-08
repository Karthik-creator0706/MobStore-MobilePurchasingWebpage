import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from '../../Component/Header/Navbar'
import Footer from '../../Component/Footer/Footer'

import Home from '../../Pages/Home';
import Shop from '../../Pages/Shop';
import Categories from '../../Pages/Categories';
import About from '../../Pages/About';
import Contact from '../../Pages/Contact'
import Search from '../../Pages/Search';
import Login from '../../Pages/Login';
import Cart from '../../Pages/Cart';
import WhishList from '../../Pages/Whishlist';

import Shop1 from '../../Component/Shop/ShopProducts/ShopProducts1';
import Shop2 from '../../Component/Shop/ShopProducts/ShopProducts2';
import Shop3 from '../../Component/Shop/ShopProducts/ShopProducts3';
import Shop4 from '../../Component/Shop/ShopProducts/ShopProducts4';
import Shop5 from '../../Component/Shop/ShopProducts/ShopProducts5';
import Shop6 from '../../Component/Shop/ShopProducts/ShopProducts6';
import Shop7 from '../../Component/Shop/ShopProducts/ShopProducts7';

import ResetPage from '../../Component/Login/ResetPage/RestPage'
import LoginPage from '../../Component/Login/Loginpage/LoginPage'



function Routing() {
  return (
    <div>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/Shop" element={<Shop />}></Route>
          <Route path="/Categories" element={<Categories />}></Route>
          <Route path="/About" element={<About />}></Route>
          <Route path="/Contact" element={<Contact />}></Route>
          <Route path="/Search" element={<Search />}></Route>
          <Route path="/Login" element={<Login />}></Route>
          <Route path="/Cart" element={<Cart />}></Route>
          <Route path="/WhishList" element={<WhishList />}></Route>

          <Route path="/Shop1" element={<Shop1 />}></Route>
          <Route path="/Shop2" element={<Shop2 />}></Route>
          <Route path="/Shop3" element={<Shop3 />}></Route>
          <Route path="/Shop4" element={<Shop4 />}></Route>
          <Route path="/Shop5" element={<Shop5 />}></Route>
          <Route path="/Shop6" element={<Shop6 />}></Route>
          <Route path="/Shop7" element={<Shop7 />}></Route>

          <Route path="/ResetPage" element={<ResetPage />}></Route>
          <Route path="/LoginPage" element={<LoginPage />}></Route>   
        </Routes>
        <Footer />
      </BrowserRouter>

    </div>
  )
}

export default Routing;