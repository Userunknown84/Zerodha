import React from 'react';
import ReactDOM from 'react-dom/client';
import HomePage from './landing_page/home/HomePage';
import './index.css';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Signup from "./landing_page/signup/Signup";
import AboutPage from "./landing_page/about/AboutPage";
import ProductPage from "./landing_page/products/ProductsPage";
import PricingPage from "./landing_page/pricing/PricingPage";
import SupportPage from "./landing_page/support/SupportPage";
import Navbar  from './landing_page/Navbar';
import Footer from './landing_page/Footer';
import NotFound  from './landing_page/NotFound';
import Login from './landing_page/login/login';
import { CookiesProvider } from "react-cookie";
import Home from "./Home";
import { AuthProvider } from "./landing_page/AuthContext";



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
   <CookiesProvider>
  <BrowserRouter>
  <AuthProvider>
  <Navbar/>
  <Routes>
    <Route path='/' element={<HomePage/>}/>
    <Route path='/signup' element={<Signup/>}/>
    <Route path="/home" element={<Home />} />
    <Route path='/login' element={<Login/>}/>
    <Route path='/about' element={<AboutPage/>}/>
    <Route path='/product' element={<ProductPage/>}/>
    <Route path='/pricing' element={<PricingPage/>}/>
    <Route path='/support' element={<SupportPage/>}/>
    <Route path='*' element={<NotFound/>}/>
  </Routes>
  </AuthProvider>
  <Footer/>
  </BrowserRouter>
  </CookiesProvider>
);
