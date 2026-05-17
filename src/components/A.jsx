import React from 'react'
import { useContext } from 'react'
import { CounterContext } from '../contexts/CounterContext.js'
import { UserContext } from '../contexts/UserContext.js'
import { useRef, useEffect } from 'react'

export default function A() {

  let inputRef = useRef(null)

  // Counter Context
  let { counter1, changeCounter1 } =
    useContext(CounterContext)

  // User Context
  let { user, modifiedUser } =
    useContext(UserContext)

  console.log("component A rendering")

  useEffect(() => {
    // side effect
    inputRef.current.focus()
  }, [])

  return (
    <div className='text-center shadow-2xl p-10'>

      <p className='text-3xl'>Component A</p>

      <p className='text-2xl mt-10'>
        Counter1: {counter1}
      </p>

      {/* User Details */}

      <p className='text-xl mt-4'>
        Name: {user.name}
      </p>

      <p className='text-xl'>
        Age: {user.age}
      </p>

      <p className='text-xl'>
        Email: {user.email}
      </p>

      {/* Buttons */}

      <button
        onClick={changeCounter1}
        className='bg-blue-400 p-2 mt-2'
      >
        Change Counter1
      </button>

      <button
        onClick={modifiedUser}
        className='bg-green-400 p-2 mt-2 ml-2'
      >
        Modify User
      </button>

      {/* Input */}

      <input
        ref={inputRef}
        type="text"
        className='border-4 mt-2'
      />

    </div>
  )
}