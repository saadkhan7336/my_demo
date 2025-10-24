// import React, { useState } from 'react'
// import Hprops from '../../components/homeprop/Hprops'

// function Home() {
//     const [name,setName]=useState('sami')
//   return (
//     <div>
//       hello home {name}

//       <Hprops name={name}/>
//     </div>   
// )
// }
// export default Home


// const [count,setCount]=useState(0)
// const [message,setMessage]=useState("")
// function inc() {
//   setCount(count+1)
//   setMessage("")
// }
// const  dec = ()=> {
//   if (count ===0){
//     setCount(0) 
//     setMessage("limit reached")
//   }else
//     setCount(count-1)
//     setMessage("")
// }
// return (
//   <> 
//   <h1>Counter : {count}</h1>
//   <p>{message}</p>

//   <div className='p-6 '>

//   <button onClick={inc} className='bg-blue-500  mr-5'> increase+ </button>
//   <button onClick={dec} className='bg-red-500 '>Decrease _ </button>
//   </div>


//   </>
// )
import React, { useState } from 'react'
import styled from 'styled-components'
function Home({apidata ,akey}) {
const Container=styled.div`
/* display: block; */
/* width: 100%;
align-items: center;
text-align: center;
padding: 0 150px;
background: burlywood;
display: flex;
flex-direction: column;
border-radius: 20px; */
 min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #f9f9f9;
  padding: 40px 20px;

`;
const Title=styled.h1`
color: #2c3e50;
  margin-bottom: 15px;
  font-weight: bold;
  letter-spacing: 0.4rem;
`;
const SubTitle=styled.h3`
color: #2980b9;
  margin-bottom: 30px;
`;
const Card1=styled.div`
 display: flex;
  flex-direction: column;
  align-items: center;
  gap: 25px;
  max-width: 800px;
  width: 100%;
`;

const Card=styled.div`
background: lightblue;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  border-radius: 15px;
  padding: 20px 25px;
  width: 100%;
  text-align: left;
  transition: all 0.3s ease-in-out;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  }

  h4 {
    margin-bottom: 10px;
    color: #333;
  }

  p {
    color: #555;
    line-height: 1.5;
  }
`;
  return (
<Container >
      <Title>API Key:{akey} </Title>
      <SubTitle>Mock API Data</SubTitle>
      
      
      <Card1>
      {apidata.map((item) => (
        <Card key={item.id}>
          <h4>{item.id}</h4>
          <strong>{item.title}</strong>
          <p>{item.body}</p>
          <hr />
        </Card>
      )
    )}
    </Card1>
    </Container>)


}

export default Home
