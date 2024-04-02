import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Test from './Components/test'
import MongoModal from './Components/MongoModal.jsx'
import MongoGroup from './Components/MongoGroup.jsx'
import SearchBar from './Components/SearchBar.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <SearchBar></SearchBar>
    </>
  )
}

export default App
