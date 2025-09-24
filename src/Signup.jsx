import React, { useState } from 'react'

const Signup = () => {

    const[todo,settodo]=useState([])
    const[name,setname]=useState("")

    function add(){
        const as=[{name}]
        settodo(as)
        localStorage.setItem("user",JSON.stringify(as))

    }
  return (
    <div>
        <input type="text" onChange={(e)=>setname(e.target.value)} />
        <button onClick={add}>Signup</button>
    </div>
  )
}

export default Signup