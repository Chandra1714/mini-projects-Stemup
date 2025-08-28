import React, { useContext } from 'react'
import { ThemeContext } from './ThemeProvider'

const Navbar = () => {
    const {theme} =useContext(ThemeContext);
   
  return (
    <div>
      <nav style={{padding:"10px",backgroundColor:theme==="light"?"white":"black",color:theme==="light"?"black":"white"}}>Current Theme:{theme}</nav><br /><br />
      
    </div>
  )
}

export default Navbar
