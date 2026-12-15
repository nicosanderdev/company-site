import './App.css'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router'
import { Homepage } from './pages/Homepage'
import { ContactPage } from './pages/ContactPage'
import MainHeader from './components/layout/MainHeader'
import MainFooter from './components/layout/MainFooter'

function App() {
  return (
    <Router>
      <div className="flex min-h-screen flex-col bg-bone font-body text-ink">
        <MainHeader />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/contacto" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <MainFooter />
      </div>
    </Router>
  )
}

export default App
