import React from 'react'
import { accountain, chairman, principal1, viceprinciple } from '../../image'

const SchoolAbout = () => {
  return (
    <div className=' relative container bg-gray-300 dark:bg-black py-14 px-14 border-2-grey '>
      <div className='grid md:text-4xl sm:text-3xl '>

        <div className='items-center justify-center'>
          <h1 className='text-primary text-7xl font-bold dark:text-secondary py-8 px-8 '>A Few Word About This Great School.</h1>
          <p  className='text-black  font-semibold  text-3xl dark:text-white py-8 px-12'>Martin Academy English Boarding School was established in 2008 AD (2065 BS) as a private academic institute located in Rapti Rural Municipality-6,Pathargadhawa, Deukhuri, Dang district of Nepal. This secondary school is affiliated with the National Examinations Board (NEB) and approved by the Ministry of Education, Nepal.</p>
        </div>


          <div className='flex items-center justify-center  space-x-100 py-20 grid grid-cols-1 md:grid-cols-2 px-20'>
          
            <div>
              <img src={principal1} alt="image" className='max-h-[300px] max-w-[250px] md:text-4xl sm:text-3xl text-center justify-center px-8' />
              <h1 className='text-black dark:text-white md:text-4xl sm:text-3xl font-semibold text-2xl py-3 text-center'>Mr. Om Prakash Chaudhary</h1>
              <p className='text-black dark:text-white font-semibold text-xl py-2 text-center px-5'>Principal</p>
            </div>

            <div>
              <img src={viceprinciple} alt="image" className='max-h-[150px] max-w-[430px]  md:text-4xl sm:text-3xl text-center justify-center px-8' />
              <h1 className='text-black dark:text-white md:text-4xl sm:text-3xl font-semibold text-2xl  py-3 text-center '>Mrs. Sushila Chaudhary </h1>
              <p className='text-black dark:text-white font-semibold text-xl py-2 text-center  px-5'> Vice-Principal</p>
            </div>

          </div>
   
          <div className='flex items-center justify-center  space-x-100 py-20 grid grid-cols-1 md:grid-cols-2 px-20'>
            <div>
              <img src={chairman} alt="image" className='max-h-[150px] max-w-[4300px] md:text-4xl sm:text-3xl px-8 text-center justify-center'/>
              <h1 className='text-black dark:text-white md:text-4xl sm:text-3xl font-semibold text-2xl py-3 text-center'>Mr. Ganesh Chaudhary</h1>
              <p className='text-black dark:text-white font-semibold text-xl py-2 text-center px-5'>Chairman</p>
            </div>

            <div>
              <img src={accountain} alt="image"className='max-h-[150px] max-w-[430px] md:text-4xl sm:text-3xl px-8 text-center justify-center'/>
              <h1 className='text-black dark:text-white md:text-4xl sm:text-3xl font-semibold text-2xl py-3 text-center'>Mrs.Janaki Gurung</h1>
              <p className='text-black dark:text-white font-semibold text-xl py-2 text-center px-5'>Accountain</p>
            </div>
          </div>

        
      </div>
    </div>
  )
}

export default SchoolAbout
