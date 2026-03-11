import React from 'react'
import User from './pages/User'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Posts from './pages/Posts'
import Comments from './pages/Comments'
import Todos from './pages/Todos'
// import Posts from './pages/Posts'
export default function App() {
  return (
    <div>

      <Routes>
        <Route path='/' element={<User/>}/>
        <Route path='/posts/:user_id' element={<Posts/>}/>
        <Route path='/comments/:user_id/:post_id' element={<Comments/>}/>
        <Route path='/todos/:user_id' element={<Todos/>}/>

      </Routes>
    </div>
  )
}
