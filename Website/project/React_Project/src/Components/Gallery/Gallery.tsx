import React from 'react'
import { dance, Dancing, photo} from '../../image'

const Gallery = () => {
    const images =[dance,Dancing,photo]
  return (
    <div className='bg-gray-300 dark:bg-black container relative'>
        
    <div className=' flex items-center justify-center'>
      <div className='flex container'>
        {images.map((src,index)=>
        <div key={index} className='w-200 h-119 overflow-hidden relative cursor-pointer rounded-lg
        shadow-lg transition-tansform duration-300 image-card'>
            <img src={src} className='w-full'/>
        </div>
         )}

      </div>
      
    </div>
       
    
    </div>
  )
}

export default Gallery
