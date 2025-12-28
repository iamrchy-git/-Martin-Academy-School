import React from 'react'
import { ClientPlan } from '../../Constant/ClientPlan'

const Client = () => {
  return (
    <div className='bg-gray-300 dark:bg-black container relative py-30'>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 py-14 px-14'>
            {ClientPlan.map((client)=>(
                <div key={client.id} className='space-x-3 sm:space-y-6 text-center sm:py-10 bg-gray-200 rounded-3xl text-secondary dark:bg-secondary dark:border-2 hover:bg-border-secondary
                hover:bg-primary/30 dark:hover:bg-primary/30 dark:text-white rounded-3xl '>
                    <h1 className='text-3xl font-bold'>{client.number}</h1>
                    <h1 className='text-2xl font-semibold'>{client.name}</h1>
                </div>
            ))}
        </div>
       
       
    </div>
  )
}

export default Client
