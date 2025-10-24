// import React, { createContext, useEffect, useState } from 'react'
// import Service2 from './Service2'
// export const  ApiContext=createContext();
// function Services() {
//     const [data,setData]=useState([])
//     useEffect(()=>{
//         fetch('https://jsonplaceholder.typicode.com/users')
//         .then((res)=>res.json())
//         .then((info)=>setData(info))
//     })
//     console.log("data",data)
//   return (
//     <ApiContext.Provider value={data}>
//       <Service2 />
//       hello parent context
//     </ApiContext.Provider>
//   )
// }

// export default Services

import React,{useReducer} from 'react'
import Service2 from './Service2'

const counterReducer =(state,action)=>{
    if (action.type==="INCREMENT"){
        console.log("counter")
        return {count:state.count+1}
    }else if (action.type==='DECREMENT'){
        return {count: state.count-1}
    }
    return state
}

const multiplyReducer=(state,action)=>{
    if(action.type==='multiply'){
        console.log("multiply")
        return {value: state.value*2}
        
    }
    return state;
};


function Services() {
const [counter,counterDispatch]=useReducer(counterReducer,{count:0})
const [multiply,multiplyDispatch]=useReducer(multiplyReducer,{value:1})



  return (
    <div>
      <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Parent Component</h2>
      <p>Count: {counter.count}</p>
      <p>Multiply: {multiply.value}</p>

      {/* controls for multiply live in Parent */}
      <button className='mr-6 bg-slate-600 text-teal-50 p-1 rounded-xl' onClick={()=>multiplyDispatch({type:"multiply"})} >multiply by 2</button>

      {/* Passing only 1st state (counter) and its dispatch down the chain */}
      {/* <ChildA state={counter} dispatch={counterDispatch} /> */}
      <Service2 state={counter} dispatch={counterDispatch} />
    </div>
    </div>
  )
}

export default Services
