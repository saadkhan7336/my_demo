import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrease, increase } from './CounterSlice';

const Rtkhome = () => {
    const count=useSelector((state)=>state.counter);
    const dispatch=useDispatch();
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Redux-Toolkit {count}</h2>
      <button onClick={()=>dispatch(increase())} >Increment</button>
      <button onClick={()=>dispatch(decrease())} >decrement</button>
    </div>
  )
}

export default Rtkhome
