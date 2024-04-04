import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Test from './Components/test'
import MongoModal from './Components/MongoModal.jsx'
import MongoGroup from './Components/MongoGroup.jsx'
import SearchBar from './Components/SearchBar.jsx'
import { Container } from '@mui/material'
import LocationSearchBar from './Components/LocationSearchBar.jsx'

function App() {
  const style = {
    display: 'flex',
    flexDirection: 'col',
    gap: '2rem',
    justifyContent: 'center',
    backgroundColor: 'white',
    padding: '2rem',
  }

  return (
    <>
    <h1 id='head'>MusicDB</h1>
    <Container sx={style}>
      <SearchBar></SearchBar>
    </Container>
      <Container sx={style}>
        <LocationSearchBar></LocationSearchBar>
      </Container>
    </>
    
  )
}

export default App
