import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ThemeProvider } from './ThemeProvider'
import Navbar from './Navbar'
import Button from './Button'

function App() {

  return (
    <ThemeProvider>
    <div>
      <Navbar/>
      <Button/>
    </div>
    </ThemeProvider>

  )
}

export default App
