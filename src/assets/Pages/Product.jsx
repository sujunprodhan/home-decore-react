import React from 'react';
import useProduct from '../../Hooks/useProduct';
import { Link } from 'react-router';
import ShowProduct from './ShowProduct';

const Product = () => {
  const {product} = useProduct()
  return (
   <div>
      <div className='max-w-6xl mx-auto mt-20 flex justify-between  items-center mb-2'>
        <h1 className='text-[2rem] font-bold'>All Product</h1>
        <button to='/product' className='font-bold ml-5 border-2 px-3 py-1 rounded-md'>Search</button>
      </div>
      <div className='min-h-[calc(100vh-285px)] max-w-6xl mx-auto grid md:grid-cols-3 grid-cols-1 gap-5'>
      {
        product.map( product => <ShowProduct key={product.id} product={product}></ShowProduct>)
      }
    </div>
    </div>
  );
};

export default Product;