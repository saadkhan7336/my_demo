import React, { useState ,useEffect} from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
// import Home from './pages/home/Home'
// import About from './pages/about/About';
import Navbar from './components/navbar/Navbar';
import { lazy,Suspense } from 'react'
import Services from './pages/service/Services';
import Rhome from './pages/reduxmain/redux/Rhome';
import Rtkhome from './pages/reduxmain/redux-toolkit/Rtkhome';
const Home=lazy(()=>import('./pages/home/Home'))
const About=lazy(()=>import('./pages/about/About'))
// const Navbar=lazy(()=>import('./components/navbar/Navbar'))
function App() {
  const [data,setData]=useState([])
  const apikey='123k1ww'
  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
    .then((res)=>res.json())
    .then((data)=>setData(data))

  },[])

  return (

    <Router>
      <Navbar/>
      <Suspense fallback={<div>Loading...</div>} >
      <Routes>
        <Route path='/' element={<Home akey={apikey}  apidata={data}  />}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/service' element={<Rhome/>}/>
        <Route path='/rtk' element={<Rtkhome/>}/>
      </Routes>
      </Suspense>
    </Router>
  )
}
export default App
