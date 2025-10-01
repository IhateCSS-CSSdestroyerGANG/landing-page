import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Main from './components/Main.jsx'
import CardsGrid from './components/CardsGrid.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'

function App() {

  return (
    <div>
      <Navbar></Navbar>
      <Header></Header>
      <Main></Main>
      <CardsGrid></CardsGrid>
      <Footer></Footer>
    </div>
  )
}

export default App
