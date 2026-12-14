import React from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Header from '../../Component/Header/Navbar'
import Footer from '../../Component/Footer/Footer'

import Home from '../../Pages/Home';
import Shop from '../../Pages/Shop';
import Accessories from '../../Pages/Accessories';
import Categories from '../../Pages/Categories';
import About from '../../Pages/About';
import Contact from '../../Pages/Contact'
import Search from '../../Pages/Search';
import Cart from '../../Pages/Cart';
import WhishList from '../../Pages/Whishlist';
import Product from '../../Pages/Product';
import AdminMessages from '../../Pages/AdminMessages';
import Privacy from '../../Pages/Privacy';
import MyOrders from '../../Pages/MyOrders';
import AdminOrders from '../../Pages/AdminOrders';
import Compare from '../../Pages/Compare';
import CompareTray from '../../Component/Compare/CompareTray';
import ErrorBoundary from '../../Component/ErrorPage/ErrorBoundary';

import { shopBrandUrl } from '../../Data/Products/brands';
import { RevealOnScroll } from '../../reveal';
import { ScrollProgress } from '../../fx';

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

// a crash inside one page keeps the menu and footer usable
function PageGuard({ children }) {
  return <ErrorBoundary page={useLocation().key}>{children}</ErrorBoundary>;
}

function Routing() {
  return (
    <div>
      <BrowserRouter>
        <ScrollProgress />
        <Header />
        <PageGuard>
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/Shop" element={<Shop />}/>
          <Route path="/Accessories" element={<Accessories />}/>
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
          <Route path="/Privacy" element={<Privacy />}/>
          <Route path="/terms" element={<Navigate to="/Privacy" replace />}/>

          {/* store admin: no password, linked from the footer */}
          <Route path="/Admin/Messages" element={<AdminMessages />}/>
          <Route path="/Admin/Orders" element={<AdminOrders />}/>

          {Object.entries(legacyShopPages).map(([page, brands]) => (
            <Route key={page} path={`/${page}`} element={<Navigate to={shopBrandUrl(...brands)} replace />}/>
          ))}

          {/* anything else, including old links → home */}
          <Route path="*" element={<Navigate to="/" replace />}/>
        </Routes>
        </PageGuard>
        <Footer />
        <CompareTray />
        <RevealOnScroll />
      </BrowserRouter>

    </div>
  )
}

export default Routing;
