import './App.css'
import { Route, Routes } from 'react-router-dom'
import { Box } from '@radix-ui/themes'
import Navigation from './components/Navigation'
import Home from './components/Home'
import Profile from './components/Profile'

function App() {
  return (
    <Box>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Box>
  )
}

export default App
