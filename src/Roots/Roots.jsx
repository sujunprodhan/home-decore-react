import React from 'react';
import Navber from '../Componets/Navber';
import { Outlet } from 'react-router';
import Footer from '../Componets/Footer';

const Roots = () => {
  return (
    <div>
      <Navber></Navber>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default Roots;