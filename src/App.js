import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Designers from './pages/Designers';
import Contact from './pages/Contact';
import Feedback from './pages/Feedback';

export default function App(){
  return (
    <div className="app-root">
      <Header />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/products" element={<Products/>} />
        <Route path="/designers" element={<Designers/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/feedback" element={<Feedback/>} />
      </Routes>
      <Footer />
    </div>
  )
}