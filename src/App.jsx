import { useState } from 'react'
import Sidebar from './Component/sidebar'
import Header from './Component/Header'
import Footer from './Component/Footer'
import Home from './Component/Home'
import About from './Component/About'
import Contact from './Component/Contact'
import Team from './Component/Team'
import Login from './Component/Login'
import AdminDashboard from './Component/Admin/AdminDashboard'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)
  const [token, setToken] = useState('')

  const handleLogin = (userData, authToken) => {
    setUser(userData)
    setToken(authToken)
    setIsLoggedIn(true)
    if (userData.username === 'admin') {
      setCurrentPage('admin')
    } else {
      setCurrentPage('home')
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUser(null)
    setToken('')
    setCurrentPage('home')
  }

  const renderPage = () => {
    switch(currentPage) {
      case 'admin': return user?.role === 'admin' ? <AdminDashboard token={token} /> : <Home />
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
      <Header username={user?.username} currentPage={currentPage} />
      <Sidebar onNavigate={setCurrentPage} username={user?.username} isAdmin={user?.role === 'admin'} />
      <main className="main-content">
        {renderPage()}
      </main>
      <Footer />
    </div>
  )
}

export default App
