import React, { memo } from 'react'

function Childabout({todo,addtodo,del}) {
    console.log('child render')
  return (
    <div className='mt-30px'>
        <h3>child component</h3>
      <button onClick={addtodo} style={{
                background:"#1e1e2f",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                padding: "2px 6px",
              }}>addTodo</button>
      <ul className='list-none'>{
        todo.map((t,index)=>(
            <li key={index}
            style={{
              margin: "8px auto",
              width: "200px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              border: "1px solid #ddd",
              padding: "5px 10px",
              borderRadius: "6px",
            }}>
                {t}
                      <button onClick={()=>del(index)} >Delete</button>
            </li>
        ))
        }
      </ul>
    </div>
  )
}

export default memo(Childabout)  
