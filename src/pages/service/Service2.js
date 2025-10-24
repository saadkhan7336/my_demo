import React from 'react'
import Service3 from './Service3'

function Service2({state,dispatch}) {
  return (
    <div style={{ border: "1px solid #eee", padding: 12, margin: 12 }}>
      hello 1st child   
      <Service3 state={state} dispatch={dispatch} />
    </div>
  )
}

export default Service2
