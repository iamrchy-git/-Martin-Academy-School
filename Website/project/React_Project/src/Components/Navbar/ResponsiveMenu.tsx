import React from 'react'
import { logo } from '../../image'
import { NavLinks } from '../../Constant/NavLinks'

type ResponsiveMenuprops ={
  showMenu : boolean
}
const ResponsiveMenu = ({showMenu}:ResponsiveMenuprops ) => {
  return (
    <div className={`${showMenu ?"left-0":"left-[-100%]"}
    fixed top-0 flex flex-col bg-white h-screen dark:bg-gray-900 w-[75%] px-5  pt-22`}>
       <div>
        <img src={logo} alt="image" className='w-21' />
       </div>

       <div>
          <ul className='flex flex-col gap-8'>
           {NavLinks.map((item)=>(
              <li key={item.id}>
                <a href={item.link} className='capitalize'>{item.name}</a>
              </li>
           ))}
         </ul>
       </div>
    </div>
  );
}

export default ResponsiveMenu
