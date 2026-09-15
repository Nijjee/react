import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Message from './components/Messages.jsx'
import UserCard from './components/UserCard.jsx'
import Counter from './components/Counter.jsx'
import PostForm from './components/PostForm.jsx'

function App() {


  return (
    <>
      <h2>Профиль</h2>
      <UserCard />
      <h3>Напиши пост</h3>
      <div className='card-holder'>
        <PostForm />
      </div>
      <Counter />
      <br /> <br /><br />
    </>
  )
}

export default App;
