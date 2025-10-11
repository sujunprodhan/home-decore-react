import React from 'react';
import Product from './Product';
import { Link } from 'react-router';

const FurnitureCard = ({ product }) => {
  const {name, category, material, image, price, id} = product;

  return <div>
    <div className='border border-gray-300 p-5 rounded-md mb-20 shadow-md '>
         <div>
          <img className='w-full h-[350px] bg-gray-200 p-5 rounded-md hover:scale-105 duration-500' src={image} alt="" />
        </div>
        <div className='my-3'>
          <h1 className='text-[1.25rem] font-bold'>{name}</h1>
          <p className='font-semibold text-[#8d7c7c]'>Categroey: {category} </p>
        </div>
        <div className='flex justify-between text-[#8d7c7c] font-semibold'>
          <p>Made By: {material}</p>
        </div>
        <div className='flex justify-between mt-5'>
          <button className='bg-[#CEFAFE] text-[1.25rem] px-3 py-1 font-semibold rounded-md text-[#0092B8]'><span className='text-[#0092B8]'>$</span> {price}</button>
          <Link to={`productdetails/${id}`} className='bg-[#0092B8] text-[1.25rem] px-3 py-1 font-semibold rounded-md text-[#fff]'>View Details</Link>
        </div>
       </div>
  </div>;
};

export default FurnitureCard;
