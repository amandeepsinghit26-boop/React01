import React from 'react'

const Button = (props) => {
  return (
    <div>
      <button className='text-black rounded-2xl text-lg w-fit font-bold p-2 mt-1.5 bg-white'>{props.text}</button>
    </div>
  )
}

export default Button
