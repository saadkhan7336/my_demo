// import React, { useContext } from 'react'
// import { ApiContext } from './Services'
import Service4 from './Service4'

function Service3({state,dispatch}) {


  return (
    <div style={{ border: "1px solid #eee", padding: 12, margin: 12 }}>
      <h3>hello sub-child B context</h3>
            <p>received count: {state.count}</p>

    <Service4 state={state} dispatch={dispatch}/>
    </div>
  )
}

export default Service3
