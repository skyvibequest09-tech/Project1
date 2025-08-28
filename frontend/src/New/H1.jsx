// import React from 'react'
// import {Link} from 'react-router-dom'
// const H1 = () => {
//   return (
//     <div>
//        <div className='bg-slate-800 flex items-center h-16 justify-between fixed z-50 w-full'>
//         <h1 className='text-yellow-500 text-4xl ml-10 italic font-semibold tracking-wider'>Laraib Amir</h1>
//        < div className='flex font-semibold gap-x-10 text-white mr-10 '>
//        <Link to={'/img'} className='hover:text-yellow-500 transition duration-500'>Home</Link>
//        <Link to={'/h2'} className='hover:text-yellow-500 transition duration-500'>About Us</Link>
//        <Link to={'/h3'} className='hover:text-yellow-500 transition duration-500'>Services</Link>
//        <Link to={'/h4'} className='hover:text-yellow-500 transition duration-500'>Our Team</Link>
//        <Link to={'/h5'} className='hover:text-yellow-500 transition duration-500'>Contact Us</Link>
//         </div>
//         </div>
//        </div>  
//   )
// }
// export default H1




import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const H1 = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div>
      <div className="bg-slate-800 flex items-center h-16 justify-between fixed z-50 w-full px-4 md:px-10">
        {/* Logo */}
        <h1 className="text-yellow-500 text-2xl md:text-4xl italic font-semibold tracking-wider">
          Laraib Amir
        </h1>

        {/* Hamburger Icon (Mobile only) */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-white focus:outline-none"
          >
            {/* Simple Hamburger icon */}
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex font-semibold gap-x-10 text-white">
          <Link to="/img" className="hover:text-yellow-500 transition duration-500">
            Home
          </Link>
          <Link to="/h2"  class="text-lg font-semibold text-yellow-500 hover:text-pink-600 transform hover:scale-110 transition duration-300 inline-block cursor-pointer">
            About Us
          </Link>
          <Link to="/h3" className="hover:text-yellow-500 transition duration-500">
            Services
          </Link>
          <Link to="/h4" className="hover:text-yellow-500 transition duration-500">
            Our Team
          </Link>
          <Link to="/h5" className="hover:text-yellow-500 transition duration-500">
            Contact Us
          </Link>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-800 text-white px-4 pt-16 pb-4 fixed top-0 left-0 w-full z-40">
          <div className="flex flex-col space-y-4 font-semibold">
            <Link
              to="/img"
              onClick={toggleMenu}
              className="hover:text-yellow-500 transition duration-300"
            >
              Home
            </Link>
            <Link
              to="/h2"
              onClick={toggleMenu}
              className="hover:text-yellow-500 transition duration-300"
            >
              About Us
            </Link>
            <Link
              to="/h3"
              onClick={toggleMenu}
              className="hover:text-yellow-500 transition duration-300"
            >
              Services
            </Link>
            <Link
              to="/h4"
              onClick={toggleMenu}
              className="hover:text-yellow-500 transition duration-300"
            >
              Our Team
            </Link>
            <Link
              to="/h5"
              onClick={toggleMenu}
              className="hover:text-yellow-500 transition duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default H1;
