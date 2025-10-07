import React from 'react'
import coffeeimg3 from './assets/coffeeimg3.jpg'
import { TypeAnimation } from 'react-type-animation';

const Header = () => {
  
  return (
    <>
      <div>
        <img className='h-[500px] w-[100%] object-cover' src={coffeeimg3} alt="" />
        <h3 className='absolute inset-0 p-40 font-bold text-4xl'><TypeAnimation
      sequence={[
        // Same substring at the start will only be typed out once, initially
        'Some days make the coffee, other days the coffee makes you',
        2000, // wait 1s before replacing "Mice" with "Hamsters"
      ]}
      wrapper="span"
      speed={50}
      style={{ fontSize: '2em', display: 'inline-block' }}
      repeat={Infinity}
    /></h3>
    <div className='absolute inset-0 p-110 '>
        <button className='border-1 p-2 m-3 rounded bg-amber-900/10 font-semibold '  >Explore More</button>
        <button className='border-1 p-2  rounded bg-amber-900/10 font-semibold '>About us</button>
    </div>    
        </div>
    </>
  )
 } 

export default Header
