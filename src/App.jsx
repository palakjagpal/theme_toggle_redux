import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useSelector } from 'react-redux'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'

function App() {
  const theme = useSelector(
    (state) => state.theme.mode
  )
  return (
    <>
      <div className={`app ${theme}`}>
        <Navbar />

        <div className="layout">
          <Sidebar />
          <MainContent />
        </div>
      </div>
    </>
  )
}

export default App
