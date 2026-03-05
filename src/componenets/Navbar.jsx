import React from 'react';

const Navbar = () => {
    return (
        <div className=' bg-white '>
            <div className="navbar w-11/12 mx-auto text-black shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow text-gray-200">
        <li><a className='hover:underline'>Home</a></li>
      <li><a className='hover:underline'>FAQ</a></li>
      <li><a className='hover:underline'>Changelog</a></li>
      <li><a className='hover:underline'>Blog</a></li>
      <li><a className='hover:underline'>Download</a></li>
      <li><a className='hover:underline'>Contact</a></li>
      </ul>
    </div>
    <h2 className="font-bold btn-ghost text-xl">CS — Ticket System</h2>
  </div>
  <div className="navbar-end hidden lg:flex">
   <ul className="menu menu-horizontal px-1 text-gray-600">
      <li><a className='hover:underline'>Home</a></li>
      <li><a className='hover:underline'>FAQ</a></li>
      <li><a className='hover:underline'>Changelog</a></li>
      <li><a className='hover:underline'>Blog</a></li>
      <li><a className='hover:underline'>Download</a></li>
      <li><a className='hover:underline'>Contact</a></li>
     
    </ul>
  </div>
  <div className="navbar-end">
     
    <button className='btn btn-outline border-none text-center items-center text-white  gradient-bg '>+  New Ticket</button>
  </div>
</div>
        </div>
    );
};

export default Navbar;