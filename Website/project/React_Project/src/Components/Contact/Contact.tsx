import React from 'react'
import { FaFacebook, FaWhatsapp } from 'react-icons/fa'
import { MdEmail, MdLocationOn } from 'react-icons/md'

const Contact = () => {
    return (
        <div className='bg-gray-600 dark:bg-black container relative dark:text-white text-white'>
            <div className='flex items-center justify-between py-14 px-14'>

            
                <div className='grid grid-cols-1 md:grid-cols-2 space-x-14' >

                    <div className='px-9'>
                        <h1 className='text-5xl font-bold py-5 dark:text-secondary text-primary'>About School</h1>
                        <div className='grid-cols-1 md:grid-cols-1 '>
                            <p>Martine School is a distinguished educational institution known for its commitment to academic excellence and holistic development. It offers a well-rounded curriculum that emphasizes both intellectual growth and personal development. With a focus on fostering a supportive and inclusive learning environment, Martine School aims to prepare students for success in a globalized world through innovative teaching methods and a strong emphasis on character education.</p>

                            <div className='flex py-5'>
                                <a href="#" className='icon'><FaFacebook /></a>
                                <a href="#" className='icon'><FaWhatsapp /></a>
                            </div>
                        </div>

                    </div>



                    <div className='items-center'>
                        <h1 className='text-5xl font-bold py-5 dark:text-secondary text-primary'>Contact:</h1>
                            <div className='flex items-center space-x-3 py-3'>
                                <a href="#"className='icon'><FaWhatsapp /></a>
                                <div>
                                <p>985-7879875</p>
                                <p>9847823220</p>
                                </div>
                              
                            </div>
                            <div className='flex items-center py-3'>
                                   <a href="#" className='icon'><MdEmail/></a>
                                   <p>martinacademy2065@gmail.com</p>
                                   
                            </div>
                          
                          <div className='flex items-center py-3'>
                               <a href="#" className='icon'><MdLocationOn/></a>
                               <p>Rapti RM-6 Dang, Dang District, Nepal</p>
                          </div>

                    </div>

                </div>
             </div>
        </div>
    )
}

export default Contact
