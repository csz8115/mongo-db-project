import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Test from './Components/test'
import MongoModal from './Components/MongoModal.jsx'
import MongoGroup from './Components/MongoGroup.jsx'
import SearchBar from './Components/SearchBar.jsx'
import { Container } from '@mui/material'

function App() {
  const style = {
    display: 'flex',
    flexDirection: 'col',
    gap: '2rem',
    justifyContent: 'center',
    backgroundColor: 'lightblue',
    padding: '2rem',
  }

  return (
    <Container sx={style}>
      <SearchBar></SearchBar>
    </Container>
  )
}

export default App
