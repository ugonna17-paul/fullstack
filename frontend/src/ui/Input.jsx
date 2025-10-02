import React from 'react'

const Input = ({type, placeholder, change, name }) => {
  return (
    <input name={name} type={type} placeholder={placeholder} onChange={change} />
  )
}

export default Input