import React from 'react'
import { FaFacebook, FaWhatsapp } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='w-full bg-gray-200 dark:bg-gray-500 container h-[150px]'>
        <div className='items-center justify-center text-center py-7'>
            <div className='grid md:grid-cols-3 grid-cols-1 items-center'>

                <div className='flex items-center justify-center gap-5 text-2xl'>
                    <a href="#" className='icon'><FaFacebook/></a>
                    <a href="#" className='icon'><FaWhatsapp/></a>
                    
                </div>
                <div className='flex items-center justify-center py-5'>
                  <p className='text-2xl '>@copy2025 design by <span className='text-secondary font-semibold'>Rabina Chaudhary </span><a href="">All right reserved</a></p>
                </div>
                <div className='text-2xl'>Contact: 985-7879875</div>
            </div>
        </div>
       
    </div>
  )
}

export default Footer
