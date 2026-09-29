import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

import Header from '../../Component/Header/Navbar'
import Footer from '../../Component/Footer/Footer'
import RequireAuth from './RequireAuth';
import RequireAdmin from './RequireAdmin';

import Home from '../../Pages/Home';
import Shop from '../../Pages/Shop';
import Categories from '../../Pages/Categories';
import About from '../../Pages/About';
import Contact from '../../Pages/Contact'
import Search from '../../Pages/Search';
import Login from '../../Pages/Login';
import Cart from '../../Pages/Cart';
import WhishList from '../../Pages/Whishlist';
import Product from '../../Pages/Product';
import AdminMessages from '../../Pages/AdminMessages';
import Privacy from '../../Pages/Privacy';
import MyOrders from '../../Pages/MyOrders';
import AdminOrders from '../../Pages/AdminOrders';
import Compare from '../../Pages/Compare';
import CompareTray from '../../Component/Compare/CompareTray';

import ResetPage from '../../Component/Login/ResetPage/RestPage'
import LoginPage from '../../Component/Login/Loginpage/LoginPage'

import { shopBrandUrl } from '../../Data/Products/brands';

// old /Shop1 … /Shop7 pages → the shop filtered to the brands each one used to show
const legacyShopPages = {
  Shop1: ['Apple'],
  Shop2: ['Samsung'],
  Shop3: ['Vivo', 'IQOO'],
  Shop4: ['Oneplus'],
  Shop5: ['Asus', 'Google'],
  Shop6: ['Oppo'],
  Shop7: ['Xiaomi', 'Realme', 'Nothing'],
};


function Routing() {
  const currentUser = useSelector(state => state.auth.currentUser)
  return (
    <div>
      <BrowserRouter>
        {/* header/footer only after login */}
        {currentUser && <Header />}
        <Routes>
          {/* public */}
          <Route path="/Login" element={<Login />}/>
          <Route path="/LoginPage" element={<LoginPage />}/>
          <Route path="/ResetPage" element={<ResetPage />}/>
          <Route path="/Privacy" element={<Privacy />}/>
          <Route path="/terms" element={<Navigate to="/Privacy" replace />}/>

          {/* login required */}
          <Route element={<RequireAuth />}>
            <Route path="/" element={<Home />}/>
            <Route path="/Shop" element={<Shop />}/>
            <Route path="/Categories" element={<Categories />}/>
            <Route path="/About" element={<About />}/>
            <Route path="/Contact" element={<Contact />}/>
            <Route path="/Search" element={<Search />}/>
            <Route path="/Cart" element={<Cart />}/>
            <Route path="/WhishList" element={<WhishList />}/>
            <Route path="/Wishlist" element={<Navigate to="/WhishList" replace />}/>
            <Route path="/Product/:id/:slug?" element={<Product />}/>
            <Route path="/Orders" element={<MyOrders />}/>
            <Route path="/Compare" element={<Compare />}/>

            {/* admin only */}
            <Route element={<RequireAdmin />}>
              <Route path="/Admin/Messages" element={<AdminMessages />}/>
              <Route path="/Admin/Orders" element={<AdminOrders />}/>
            </Route>

            {Object.entries(legacyShopPages).map(([page, brands]) => (
              <Route key={page} path={`/${page}`} element={<Navigate to={shopBrandUrl(...brands)} replace />}/>
            ))}
          </Route>

          <Route path="*" element={<Navigate to="/" replace />}/>
        </Routes>
        {currentUser && <Footer />}
        {currentUser && <CompareTray />}
      </BrowserRouter>

    </div>
  )
}

export default Routing;
