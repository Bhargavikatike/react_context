import React from 'react'
import {useContext} from 'react'
import {CounterContext} from '../contexts/CounterContext.js'
import { useTest } from '../store/TestStore.js'

export default function  () {
  const x=useTest((state)=>state.x)
  const incrementy = useTest((state) => state.incrementx)
  //const {incrementy}=useTest((state)=>(state.incrementx))//{x:10,y=20}
  console.log(useTest())
  let {counter1,counter2,changeCounter1,changeCounter2}=useContext(CounterContext)
    console.log("component B rendering")
  return (
    <div className='text-center shadow-2xl p-10'>
        <p className='text-3xl'>Component B</p>
        <p className='text-2xl mt-10'> Counter1:{counter1}</p>
        <p className='text-2xl mt-10'> Counter2:{counter2}</p>
        <button onClick={changeCounter1} className='bg-blue-400 p-2 mt-2'>Change Counter1</button>
        <button onClick={changeCounter2} className='bg-blue-400 p-2 mt-2'>Change Counter2</button>
    </div>
  )
}
