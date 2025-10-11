import React from 'react'
import { Link } from 'react-router-dom'
import Home from './Components/Home'

const Nvbar = () => {
  return (
    <>
     <div className='bg-amber-900 text-white flex flex-row justify-around text-center p-5'>
      <Link to="/">Brew Coffee </Link>  {/* Shows all components */}
<Link to="/home">Home</Link>   {/* Shows only Home */}
<Link to="/menu">Menu</Link> 
      <Link to="/about">About us</Link>
      <Link to="/contact">Contact</Link>
     </div>
    </>
    
  )
}

export default Nvbar
