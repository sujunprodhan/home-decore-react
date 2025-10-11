// import React, { use } from 'react';
import useProduct from '../Hooks/useProduct';
import FurnitureCard from './FurnitureCard';
import { Link } from 'react-router';
// const furniturePromise = fetch('furniture.json')
// .then(res =>res.json())

const Home = () => {
  // const product = useLoaderData()
  // const furnitureData = use(furniturePromise)
  // const fetureProduct = furnitureData.slice(0, 6)

  // useHook alatarnativ way
  const {product} = useProduct();  
  const featureProduct = product.slice(0, 6);

  return (
    <div>
      <div className="max-w-6xl mx-auto mt-20 flex justify-between  items-center mb-2">
        <h1 className="text-[2rem] font-bold">Featured Product</h1>
        <Link to="/product" className="font-bold ml-5 border-2 px-3 py-1 rounded-md">
          See All Product
        </Link>
      </div>
      <div className="min-h-[calc(100vh-285px)] max-w-6xl mx-auto grid md:grid-cols-3 grid-cols-1 gap-5">
        {featureProduct.map((product) => (
          <FurnitureCard key={product.id} product={product}></FurnitureCard>
        ))}
      </div>
    </div>
  );
};

export default Home;
