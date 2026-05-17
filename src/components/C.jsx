import React from 'react'
import {useContext} from 'react'
import {CounterContext} from '../contexts/CounterContext.js'
import {useTest} from '../store/TestStore.js'

export default function C() {
  const {x,incrementx}=useTest()//{x:10,y=20}
  console.log(useTest())
  let {counter1,changeCounter1}=useContext(CounterContext)
    console.log("component C rendering")
  return (
    <div className='text-center shadow-2xl p-10'>
        <p className='text-3xl'>Component C</p>
        <p className='text-2xl mt-10'> Counter1: {counter1}</p>
        <button onClick={changeCounter1} className='bg-blue-400 p-2 mt-2'>Change Counter1</button>
    </div>
  )
}