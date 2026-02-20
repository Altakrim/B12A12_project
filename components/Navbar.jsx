import Link from 'next/link';
import React from 'react';

const Navbar = () => {
  const nav = <>
  <li><Link href={"/"}>Home</Link></li>
  <li><Link href={"/about"}>About</Link></li>
  <li><Link href={"/contact"}>Contact</Link></li>
  </>
    return (
       <div className="navbar shadow-sm mb-2">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
      
        tabIndex="-1"
        className="menu menu-sm dropdown-content rounded-box z-1 mt-3 w-52 p-2 shadow">
        {nav}
      </ul>
    </div>
    <Link href={"/"} className="btn btn-ghost text-xl">Care.xyz</Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
     {nav}
    </ul>

  </div>
  <div className="navbar-end">
     <div className="flex items-center gap-4 ">
              <button  className="btn-primary">
                Login
              </button>
              <Link href="/signup" className="ml-2">
                <button className="btn-secondary">Register</button>
              </Link>
            </div>
  </div>
</div>
    );
};

export default Navbar;