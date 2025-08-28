import React, {useEffect,useState } from 'react'
import UserCard from './UserCard';

const UserDirectory = () => {
    const[users,setusers]=useState([]);

    useEffect(()=>{
        fetch("https://randomuser.me/api/?results=20")
        .then((res)=>res.json())
        .then((data)=>setusers(data.results));
    },[]);
  return (
    
    <div className='p-9 bg-pink-200'>
      <h1 className='text-center text-4xl font-bold mb-9 bg-green-950 text-white p-5'>User Directory</h1>
      <div className='grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  '>
        {users.map((user,index)=>(
            <UserCard key={index} user={user} />

        ))}
      </div>
    </div>
  )
}

export default UserDirectory
