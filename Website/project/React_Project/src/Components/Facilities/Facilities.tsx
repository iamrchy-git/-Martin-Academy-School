import React from 'react'
import { computerlab, firstaid, library, skillteacher, transportation } from '../../image'

const Facilities = () => {
    return (
        <div className='container bg-gray-300 dark:bg-black dark:text-white py-14 relative'>
            
                <h1 className='text-primary dark:bg-black text-center  dark:text-secondary text-6xl justify-center font-bold py-8'>OUR FACILITIES</h1>
                <p className='text-black text-center justify-center text-2xl font-semibold dark:text-white py-3'>School gives some facility to the student with teacher and staffs</p>


                <div className='py-14 px-20'>
                    <h1 className='text-primary dark:bg-black dark:text-secondary text-3xl pl-10 font-bold'>SKILLED TEACHERS</h1>
                    <div className='flex justify-center items-center gap-14 py-8 px-5'>
                        <img src={skillteacher} alt="image" className='w-20px h-20px'/>
                        <p className='text-2xl '>Our experience and qualified teachers are dedicated to providing quality education.</p>
                    </div>

                </div>

                <div className='py-14 px-20'>
                    <h1 className='text-primary dark:bg-black dark:text-secondary text-3xl pl-10 font-bold grid'>TRANSPORTATION</h1>
                    <div className='flex justify-center items-center gap-14 py-8 px-5'>
                        <img src={transportation} alt="image" className='w-20px h-20px px-5' />
                        <p className='text-2xl '>Reliable transportation services are available for easy commuting to and from the college.</p>
                    </div>

                </div>

                <div className='py-14 px-20'>
                    <h1 className='text-primary dark:bg-black dark:text-secondary text-3xl pl-10 font-bold'>COMPUTER LAB</h1>
                    <div className='flex justify-center items-center gap-14 py-8 px-5'>
                        <img src={computerlab} alt="image" className='w-20px h-20px px-5' />
                        <p className='text-2xl '>Our computer lab is equipped with moder technology to support student learning.</p>
                    </div>
                </div>


                <div className='py-14 px-20'>
                    <h1 className='text-primary dark:bg-black dark:text-secondary text-3xl px-30 font-bold'>LIBRARY AUDIO-VISUAL CENTER</h1>
                    <div className='flex justify-center items-center gap-14 py-8 px-5'>
                        <img src={library} alt="image" className='w-25px h-25px'/>
                        <p className='text-2xl '>The Library and AV centers provide vast resources for research and learning.</p>
                    </div>

                </div>

                <div className='py-14 px-20'>
                    <h1 className='text-primary dark:bg-black dark:text-secondary text-3xl px-30 font-bold'>FIRST AID</h1>
                    <div className='flex justify-center items-center gap-14 py-8 px-5'>
                        <img src={firstaid} alt="" className='w-10px h-20px'/>
                         <p className='text-2xl '>Our infirmary provide immediate medical care and first aid in case of emergencies.</p>
                    </div>
                   
                </div>

            
        </div>
    )
}

export default Facilities
