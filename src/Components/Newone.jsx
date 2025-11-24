import React from 'react'
import {  CustomHooks } from './CustomHooks'

const Newone = () => {
    const [count, increment, drecrement,Reset] = CustomHooks()
  return (
    <div>
        count :{count}
        <button onClick={increment}>increment</button>
        <button onClick={drecrement}>increment</button>
        <button onClick={Reset}>increment</button>
    </div>
  )
}

export default Newone