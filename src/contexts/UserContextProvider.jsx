import React from 'react'
import {UserContext} from './UserContext'
import {useState} from 'react'



export default function UserContextProvider({children}) {
    //user state
    const [user,setUser]=useState(
        {
        name:"bhargavi",
        age:20,
        email:"bhar@gmail.com"
        }
    )
    //function for modified user
    const modifiedUser = () => {
    setUser({
        ...user,
        age: 21
    })
}

  return (
    
    <UserContext.Provider value={{user,modifiedUser}}>
        {children}
    </UserContext.Provider>
        
  )
}
