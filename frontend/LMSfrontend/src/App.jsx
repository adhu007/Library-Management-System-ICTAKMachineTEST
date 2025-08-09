import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Author from './Components/Author'
import Book from './Components/Book'
import Categories from './Components/Categories'
import Home from './Components/Home'

function App() {
  

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/author' element={<Author/>}/>
      <Route path='/book' element={<Book/>}/>
      <Route path='/categories' element={<Categories/>}/>
    </Routes>
    </>
  )
}

export default App
