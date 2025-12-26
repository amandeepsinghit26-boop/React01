import React from 'react'
import Button from './Button'
const Card = (props) => {


  return (
    <div className='flex'>
   <div className=" h-[320px] w-[150px] bg-black border-2 border-red-300 rounded-2xl px-3 py-3 w-fit mb-2 font-mono flex-col gap-1 items-center">

    <img className='h-[150px] w-[150px] rounded-2xl object-cover' src={props.img} alt="" />
     <h1 className='text-3xl text-white mt-2'>{props.user}</h1>
     <h1 className='text-3xl text-white mt-2'>{props.age}</h1>
  <Button text={props.text} />
  </div>
    </div>
  )
}

export default Card
