import React from 'react'
import { Building } from '../../image'


const About = () => {
  return (
    <div className='bg-gray-300 dark:bg-black py-14 container relative'>
        <div className='grid grid-cols-1 md:grid-cols-2'>
            <img src={Building} alt="image" className='w-400px  px-5 py-20' />
            <div>
                <div>
                    <p className='text-2xl md:text-4xl font-semibold text-primary px-5 py-5 dark:text-secondary'>Martin Academy English Boarding School</p>
                </div>
                <div className='text- justify dark:text-white px-7 py-7'>
                 <p>Martin Academy Englaish Boarding School was established in 2008 AD (2065) BS as a Private academic institute located in Rapti Rural Municipality-6 ,Deukhuri,Dang, Nepal. This secondary  school is affiliated with the (NEB) National Examinations Board and approved by the Ministry of Education, Nepal. Martin Academy English Boarding School , Pathargadhawa-Deukhuri, Dang provides the Basic to Ten  level education with moderate and affordable fees structures.It provides various scholarship schemes for deserving, hardworking and the deprived students of the community.Martin Academy English Boarding School, Dang provides various facilities such as Sports, Library, Internet, Computer Lab, Extra-curricular activities (ECA),Transportation, Conference Hall, Cafeteria, Educational tours, Classrooms, regular test, Counseling, multimedia, and scholarships facilities.Martin School is a distinguished educational institute known for its commitment to academic excellence and holistic development . It offers a well-rounded curriculum that emphasizes both intellectual growth and personal development. With a focus on fostering a supportive and inclusive learning, Martin School aims to prepare students for success in a globalized world through innovative teaching methods and a strong emphasis on character education.
                  </p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default About
