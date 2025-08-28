import React from 'react'
import { ThemeContext } from './ThemeProvider';
import { useContext } from 'react';

const Button = () => {
    const {theme,toggleTheme} =useContext(ThemeContext);
  return (
    <div>
      <button onClick={toggleTheme}  style={{padding:"10px",backgroundColor:theme==="light"?"white":"black",color:theme==="light"?"black":"white"}}>Click Me!</button>
    </div>
  )
}

export default Button

