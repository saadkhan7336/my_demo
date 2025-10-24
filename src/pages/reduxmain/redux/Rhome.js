import React from 'react'
import {useDispatch,useSelector} from 'react-redux'
import { incNumber,decNumber } from './actions/action'
const Rhome = () => {
const count=useSelector(state=>state.counter)
const dispatch=useDispatch();
  return (
    <div>
      <h1>redux counter:{count}</h1>
      <button onClick={()=>dispatch(incNumber())} >increment</button>
      <button onClick={()=>dispatch(decNumber())} >deccrement</button>
    </div>
  )
}

export default Rhome
