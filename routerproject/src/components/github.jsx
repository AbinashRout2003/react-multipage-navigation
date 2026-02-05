import React from 'react'
import { useState,useEffect } from 'react'

const Github = () => {
    const [data,Setdata] = useState([])
    useEffect(() => {
      fetch('https://api.github.com/users/AbinashRout2003')
      .then((res)=>res.json()).then((data)=>{
    console.log(data);
      Setdata(data)}).catch((e)=>console.log(e))
    }, [])
    
  return (
    <div className="text-center m-4 bg-grey-600 text-white p-4
    text-3xl">Github followers:{data.followers}</div>
  )
}

export default Github