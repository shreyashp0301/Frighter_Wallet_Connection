import React from 'react'
import Header from '../components/header'
import FreighterSetup from '../components/FreighterSetup'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <FreighterSetup />
      <main className="main-content">
        {/* Add your dApp content here */}
      </main>
    </div>
  )
}

export default App
