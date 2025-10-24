import React from 'react'

function Service4({state,dispatch}) {
  return (
    <div style={{ border: "1px dashed #bbb", padding: 12, margin: 12 }}>
      <h2>hello sub sub child C</h2>
      <p>count:{state.count}</p>
      <button className='mr-6 bg-lime-950 text-teal-50 p-1 rounded-xl' onClick={()=>dispatch({type:"INCREMENT"})} >Increment</button>
      <button className='bg-pink-800 p-1 text-white rounded-xl' onClick={()=>dispatch({type:"DECREMENT"})} >DECREMENT</button>

    </div>
  )
}

export default Service4
