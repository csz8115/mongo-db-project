import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Test from './Components/test'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Test></Test>
    </>
  )
}

export default App
