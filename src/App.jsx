import { useState } from 'react'
import Sidebar from './Component/sidebar'
import Header from './Component/Header'
import Footer from './Component/Footer'
import Home from './Component/Home'
import About from './Component/About'
import Contact from './Component/Contact'
import Team from './Component/Team'
import Login from './Component/Login'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState('')

  const handleLogin = (user) => {
    setUsername(user)
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUsername('')
    setCurrentPage('home')
  }

  const renderPage = () => {
    switch(currentPage) {
      case 'about': return <About />
      case 'contact': return <Contact />
      case 'team': return <Team />
      case 'logout': 
        handleLogout()
        return <Home />
      default: return <Home />
    }
  }

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="app-container">
      <Header username={username} currentPage={currentPage} />
      <Sidebar onNavigate={setCurrentPage} username={username} />
      <main className="main-content">
        {renderPage()}
      </main>
      <Footer />
    </div>
  )
}

export default App
