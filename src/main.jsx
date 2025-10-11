import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router';
import Roots from './Roots/Roots';
import Home from './Pages/Home'
import About from './Pages/About'
import Product from './Pages/Product'
import Wishlist from './Pages/Wishlist'
import ProductDetails from './Pages/ProductDetails'



const router = createBrowserRouter([
  {
    path: '/',
    element: <Roots />,
    children:[
      {
        path:'/',
        element:<Home/>,
      },
      {
        path:'/about',
        element:<About/>
      },
      {
        path:'/product',
        element:<Product/>,
      },
      {
        path:'/Wishlist',
        element:<Wishlist/>
      },
      {
        path:'/productdetails/:id',
        element:<ProductDetails/>
      }
    ]
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
