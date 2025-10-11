import React, { useState } from 'react';
import useProduct from '../Hooks/useProduct';
import ShowProduct from './ShowProduct';

const Product = () => {
  const { product } = useProduct();
  const [search, setSearch] = useState('');
  // const [priceSearch, setPriceSearch] = useState('')
  // const searchPrice = priceSearch
  const term = search.trim().toLocaleLowerCase();
  const searchProduct = term
    ? product.filter((product) => product.name.toLocaleLowerCase().includes(term))
    : product;

  return (
    <div>
      <div className="max-w-6xl mx-auto mt-20 flex justify-between  items-center mb-2">
          <div className='flex gap-2 justify-center items-center'>
            <h1 className="text-[2rem] font-bold">All Product</h1>
           <span className='text-[1.25rem] font-semibold text-gray-500'>({searchProduct.length}) Product Found</span>
          </div>
        <label>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-5 py-1 border-1 border-gray-200 rounded-md outline-0"
            type="search"
            placeholder="Search Product"
          />
        </label>
        {/* <button to='/product' className='font-bold ml-5 border-2 px-3 py-1 rounded-md'>Search</button> */}
      </div>
      <div className="min-h-[calc(100vh-285px)] max-w-6xl mx-auto grid md:grid-cols-3 grid-cols-1 gap-5">
        {searchProduct.map((product) => (
          <ShowProduct key={product.id} product={product}></ShowProduct>
        ))}
      </div>
    </div>
  );
};

export default Product;
