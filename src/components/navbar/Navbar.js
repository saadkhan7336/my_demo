// import React, { useState } from 'react'
// import { Link } from 'react-router-dom'
// function Navbar() {
//   const [open,setOpen]=useState(false)
//   return (
//     <>
//      <nav className='bg-slate-800 text-white flex px-6 py-6 flex justify-between items-center '>
//         <h1 className='text-2xl font-bold '>Logo</h1>
//         <ul className="hidden md:flex gap-6">
//         <li><Link to="/" className="hover:text-blue-300">Home</Link></li>
//         <li><Link to="/about" className="hover:text-blue-300">About</Link></li>
//         <li><Link to="/services" className="hover:text-blue-300">Services</Link></li>
//         <li><Link to="/contact" className="hover:text-blue-300">Contact</Link></li>
//       </ul>

      
//       {/* Mobile Menu Button */}
//       <button
//         className="md:hidden flex flex-col space-y-1"
//         onClick={() => setOpen(!open)}
//       >
//         <span className="w-6 h-0.5 bg-white"></span>
//         <span className="w-6 h-0.5 bg-white"></span>
//         <span className="w-6 h-0.5 bg-white"></span>
//       </button>
//        {/* Mobile Menu */}
//       {open && (
//         <ul className=" absolute  top-16 left-0 w-full bg-gray-800 flex flex-col items-center gap-4 py-4 md:hidden">
//           <li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
//           <li><Link to="/about" onClick={() => setOpen(false)}>About</Link></li>
//           <li><Link to="/services" onClick={() => setOpen(false)}>Services</Link></li>
//           <li><Link to="/contact" onClick={() => setOpen(false)}>Contact</Link></li>
//         </ul>
//       )}
//         </nav> 
//     </>
//   )
// }
// export default Navbar

import React,{useState} from 'react'
import styled from 'styled-components'
import { Link } from 'react-router-dom';


const NavbarCon=styled.nav`
  background-color: #1e1e2f;
  color: white;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  position: sticky;
  top: 0;
  z-index: 1000;
`;
const Logo=styled.h1`
 font-size: 1.6rem;
  font-weight: bold;
  letter-spacing: 1px;
  color: #00c6ff;
  cursor: pointer;
`;
const MenuIcon=styled.div`
display: none;
font-size: 1rem;
cursor: pointer;

@media (max-width:768px){
  display:block
}
`;
const NavMenu=styled.ul`
list-style: none;
display: flex;
gap: 1.6rem;
margin: 0;

@media (max-width:768px){
  flex-direction: column;
  width: 100%;
  display: ${({ $open }) => ($open ? "flex" : "none")};
  background-color: #2c2c40;
  margin-top:1rem ;
  padding: 1rem 0.5rem;
  border-radius: 10px;
  transition: all 0.3s ease-in-out;
  text-align: center;
}

`;
const NavItem=styled.li`
font-weight: 500;
cursor: pointer;
transition: color 0.3s ease-in-out;
&:hover{
  color: #00c6ff;
  
}
`;



function Navbar() {
const [open,setOpen]=useState(false);
  return (
    <NavbarCon>
     <Logo>my Logo</Logo>
      {/* mobile menu display */}
    <MenuIcon onClick={()=>setOpen(!open)} >
      {open?'X':"☰"}
    </MenuIcon>


{/* navigation links */}
    <NavMenu $open={open} >
    <NavItem ><Link to='/'>Home</Link></NavItem>
    <NavItem ><Link to='/about'>About</Link></NavItem>
    <NavItem ><Link to='/service'>Services</Link></NavItem>
    <NavItem ><Link to='/rtk'>RTK</Link></NavItem>
    
    </NavMenu>

   </NavbarCon>
  )
}

export default Navbar

