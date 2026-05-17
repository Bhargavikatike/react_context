import React from 'react'
import A from './components/A'
import B from './components/B'
import C from './components/C'

export default function App() {
  return (
    <div className='flex justify-around mt-10'>
        <A/>  
        <B/>
        <C/>
    </div>
  )
}
