import React from 'react';
import { default as teachers } from "../../Constant/teachers";


const TeacherList = () => {
   
    
    return (
        <div className='bg-gray-300 container py-14 overflow-hidden dark:bg-black dark:text-white py-20 px-14 relative'>
            
                <div>
                    <h1 className='text-primary dark:bg-black text-center  dark:text-secondary text-6xl justify-center font-bold'>The Professional Experience Teacher 2008 to 2025</h1>
                </div>
                <div className=' flex gap-5 animate-scroll'>
                
                    {teachers.map((teacher) =>(
                      <div key={teacher.id} className=' flex space-y-3 sm:space-y-6 text-center sm:py-14  dark:bg-black dark:text-white  p-6  justify-center align-center py-20'>
                          {teacher.name.map((name,index)=>(
                             <p key={index} className='border-2 gap-8 flex text-center rounded-3xl p-6 m-3 bg-secondary/35  dark:shadow-primary/70 dark:text-white  text-2xl font-primary font-semibold'>{name}</p>
                          ))}
                           
                      </div>   
                    ))}
                
            </div>
        </div>
    )
}

export default TeacherList
