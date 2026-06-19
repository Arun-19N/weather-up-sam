import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {HashRouter,Routes,Route,Link } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Login from './Pages/Login'
import Nav from './Nav/Nav'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <h1>Hello</h1>


      <HashRouter>
      <Nav/> 
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/login' element={<Login/>}/>

        </Routes>
      </HashRouter>
   


    </>
  )
}

export default App
