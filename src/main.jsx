import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css'
import { Children } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import Roots from './Roots/Roots';
import Home from './assets/Pages/Home';
import About from './assets/Pages/About';
import Product from './assets/Pages/Product';
import Wishlist from './assets/Pages/Wishlist';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Roots />,
    children:[
      {
        path:'/',
        element:<Home/>,
        loader: ()=> fetch('./furniture.json')
      },
      {
        path:'/about',
        element:<About/>
      },
      {
        path:'/product',
        element:<Product/>
      },
      {
        path:'/Wishlist',
        element:<Wishlist/>
      }
    ]
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
