import React from 'react';
import { useParams } from 'react-router';
import useProduct from '../Hooks/useProduct';

const ProductDetails = () => {
  const { product } = useProduct();
  const { id } = useParams();
  const newProduct = product.find((pro) => pro.id == id);
  const { name, image, description, material, dimensions } = newProduct || [];

  return (
    <div>
      <div className="flex justify-center p-3 mx-auto">
        <div className="border border-gray-300  rounded-md mb-20 shadow-md">
          <img className="w-full h-[450px]" src={image} alt="" />
        </div>
        <div className="text-left mx-15">
          <h1 className="text-[2.50rem] font-bold">{name}</h1>
          <button className="bg-[#CEFAFE] px-3 py-1 font-semibold rounded-full text-[#0092B8]">
            {material}
          </button>
          <p className="w-[400px] text-[1.25rem] ">{description}</p>
          <p>
            <span className="font-semibold text-[#0092B8]">Dimensions: </span>
            {dimensions}
          </p>
          <p></p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
