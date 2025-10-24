// import React ,{useState}from 'react'
// function About() {

// const [message,setMessage]=useState("")
// const [count,setCount]=useState(0)
//   function inc() {
//     setCount(count+1)
//     setMessage("")
//   }
//   const  dec = ()=> {
//     if (count ===0){
//       setCount(0) 
//       setMessage("limit reached")
//     }else{
//       setCount(count-1)
//       setMessage("")
//   }}
//   return (
//     <> 
//     <h1>Counter : {count}</h1>
//     <p>{message}</p>

//     <div className='p-6 '>

//     <button onClick={inc} className='bg-blue-500  mr-5'> increase+ </button>
//     <button onClick={dec} className='bg-red-500 '>Decrease _ </button>
//     </div>

//     </>
//   )
// }
// export default About  

import React from "react"; 
import { useState,useCallback,memo } from "react"; 
import Childabout from "./Childabout"; 
function About() { 
  
  const [count,setCount]=useState(0) 
  const [todos,setTodos]=useState([]) 

console.log('parent component')

const inc =()=>{
  setCount(count+1)
}
const dec =()=>{
  setCount(count-1)
}
// child func
// const addTodo=useCallback(()=>{
//   setTodos((prev)=>[...prev,`${[prev].length+1}`])
// },[])
const addTodo = useCallback(() => {
  setTodos((prev) => [ `${todos.length + 1}`,...prev]);
}, [todos]);
// function addTodo(){
//   setTodos((prev)=>[...prev,`${todos.length+1}`])
// }
// function del(index){
//     setTodos((prev)=>prev.filter((_,i)=>i !==index))
//   }

const del=useCallback((index)=>{
  setTodos((prev)=>prev.filter((_,i)=>i !==index))
},[])

  return (
    <div style={{ textAlign: "center", marginTop: "50px"}}>
      <h3>parent component</h3>
    <h1 className="font-bold  text-xl " >Count :{count}</h1>
    <button onClick={inc} className="bg-blue-600 mr-12 p-2 rounded-2xl  text-white font-bold ">increament</button>
    <button onClick={dec} className="bg-red-500 p-2  rounded-2xl text-white font-bold " >decreament</button>

   <Childabout todo={todos} del={del} addtodo={addTodo}/>
    </div>
  );
}

export default memo(About);