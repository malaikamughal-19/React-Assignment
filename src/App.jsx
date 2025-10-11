import { useState } from 'react'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import coffeeimg1 from './assets/coffeeimg1.jpg';
import coffeeimg2 from './assets/coffeeimg2.jpg';
import coffeeimg3 from './assets/coffeeimg3.jpg';
import Cards from './Cards';
import Header from './Header';
import Footer from './Footer';
import Nvbar from './Nvbar';
import Home from './Components/Home';
import Menu from './Components/Menu';
function App() {

  return (
    <>
      <div>
        <Nvbar/>
        <Routes>
        {/* Default route - shows main page with all components */}
        <Route path="/" element={
          <>
            <Header />
            <Cards heading="Coffee" img={coffeeimg1} />
            <Cards heading="Coffee" img={coffeeimg2} />
            <Cards heading="Coffee" img={coffeeimg3} />
            <Footer />
          </>
        } />
        
        {/* Separate pages - shows only that component */}
        <Route path="/home" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
      </Routes>
      </div>
    </>
  )
}

export default App
