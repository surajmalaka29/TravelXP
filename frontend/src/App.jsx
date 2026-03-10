import './App.css'
import { Routes,Route } from 'react-router-dom'
import Login from './pages/login'
import Home from './pages/home'
import ListingDetail from './pages/detailPage'
import Admin from './pages/admin'
import ProviderProfile from './pages/providerProfile'

function App() {
  

  return (
   <Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/login" element={<Login/>} />
    <Route path="/listing" element={<ListingDetail/>} />
    <Route path="/admin/*" element={<Admin/>} />
    <Route path="/profile" element={<ProviderProfile/>} />
    
   </Routes>
  )
}

export default App
