import React, { useState } from 'react'
import logo from "../../assets/image/logo.jpg";
import{ NavLinks } from "../../Constant/NavLinks";
import Darkmode from './Darkmode';
import { IoMdClose } from 'react-icons/io';
import { CiMenuBurger } from 'react-icons/ci';
import ResponsiveMenu from './ResponsiveMenu';


const Navbar = () => {
  const [showMenu, setMenu]=useState(false);
  const handleMenuToggle = ()=>setMenu(!showMenu);
  return (
    <div className='bg-gray-300 dark:bg-black text-primary text-bold-2xl dark:text-white container'>
         <div className='flex justify-between '>
           <div>
                <img src={logo} alt="image" className='w-21'/>
            </div>

            <nav className='md:flex hidden items-center'>
                <ul className='flex gap-10'>
                 {NavLinks.map((item)=>(
                   <li key={item.id} className='font-semibold text-lg cursor-pointer'>
                    <a href={item.link}>{item.name}</a>
                   </li>
                 ))}
                 <Darkmode/>
                </ul>
            </nav>
            <div className='md:hidden flex gap-4 items-center px-5'>
              <Darkmode/>
              {showMenu ?(
                <IoMdClose onClick={handleMenuToggle}/>

              ):(
                <CiMenuBurger onClick={handleMenuToggle}/>
              )}
            </div>
            
         </div>
         <ResponsiveMenu showMenu={showMenu}/>
    </div>
  )
}

export default Navbar
