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
import Home from './Home';
function App() {

  return (
    <>
    <BrowserRouter>
      <div>
        
        <Routes>
          <Route path="/Home" element={<Home/>}/>
        </Routes>
        <Nvbar/>
        <Header/>
        <Cards heading="Coffee" img={coffeeimg1}  />
        <Cards heading="Coffee" img={coffeeimg2}  />
        <Cards heading="Coffee" img={coffeeimg3}  />
        <Footer/>
        
      </div>
      </BrowserRouter>
    </>
  )
}

export default App
