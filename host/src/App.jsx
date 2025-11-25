import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from 'remoteApp/Button';
console.log

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Host App</h1>
      <Button />
    </>
  )
}

export default App
