import React from 'react';
import { NavLink } from 'react-router';

const Navber = () => {
  return (
 <div className='flex justify-center items-center gap-5 py-5 text-[1.25rem] shadow-md'>
      <NavLink to='/'>Home</NavLink>
       <NavLink to='/about'  className={({ isActive }) => 
            isActive ? "text-blue-500" : "text-black"
          }>About Us</NavLink>
       <NavLink to='/product'  className={({ isActive }) => 
            isActive ? "text-blue-500" : "text-black"
          }>Product</NavLink>
       <NavLink to='/wishlist'  className={({ isActive }) => 
            isActive ? "text-blue-500" : "text-black"
          }>Wishlist</NavLink>
    </div>
  );
};

export default Navber;