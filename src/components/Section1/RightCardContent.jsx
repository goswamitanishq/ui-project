import React from 'react'
import { ArrowRight } from 'lucide-react';

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
          <h2 className='bg-white rounded-full text-xl font-semibold h-12 w-12 flex justify-center items-center'>{props.id+1}</h2>
          <div>
            <p className='text-shadow-2xs text-lg leading-relaxed text-white mb-14'>Labore veniam non irure aliquip aliqua mollit deserunt.Sunt magna aliqua ut labore adipisicing commodo. </p>
            <div className='flex justify-between'>
                <button style={{backgroundColor:props.color}} className=' text-white font-medium px-8 py-2 rounded-full text-lg'>{props.tag}</button>
                <button style={{backgroundColor:props.color}} className='text-white font-medium px-4 py-2 rounded-full text-lg'><ArrowRight /></button>
            </div>
          </div>
      </div>
  )
}

export default RightCardContent