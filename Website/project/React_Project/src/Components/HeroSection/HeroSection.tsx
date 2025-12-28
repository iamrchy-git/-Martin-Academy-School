import React from 'react'
import { Building } from '../../image'

const HeroSection = () => {
  return (
    <div className='relative container '>
        <img src={Building} alt="image" className='w-full h-full absolute object-cover'/>

        <div className='relative bg-white/50 dark:bg-black/70 min-h-[650px]'>
            <div className='min-h-[650px] flex items-center px-5'>

                <div className='w-full md:max-w-6xl mx-auto py-60 items-center'>
                   
                    <h1 className='text-4xl md:text-4xl sm:text-2xl sm:font-semibold font-bold capitalize dark:text-white'>EDUCATION IS ONE THINGS NO ONE CAN TAKE AWAY FROM YOU</h1>
                    <p className='dark:text-white text-2xl font-semibold py-2'>It gives us the strength to think, learn, and grow.No matter where we come from,
                         education helps us create our own path.It cannot be stolen, destroyed, or taken away. It stays with us forever, shaping our future and identity.
                        
                    </p>
                </div>    
          </div>
        </div>   
        
    </div>
  )
}

export default HeroSection
