import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import UserCard from './components/UserCard.jsx'
import Counter from './components/Counter.jsx'
import PostForm from './components/PostForm.jsx'
import Post from './components/Post.jsx'

function App() {
  const [posts, setPosts] = useState([
    { id: 1, author: 'Михаил', text: 'Люблю шансончик', likes: 123 },
    { id: 2, author: 'Анонимус', text: 'хочу взломать пентагон, куполю на компутер', likes: 999 },
    { id: 3, author: 'Апчихба', text: 'Победил в конкурсе "Пивное пузико как у телепузика" горжусь собой!', likes: 1000000 }
  ]);

  return (
    <>
      <h2>Профиль</h2>
      <UserCard />
      <h3>Напиши пост</h3>
      <div className='card-holder'>
        <PostForm />
      </div>
      <h3>Лента новостей</h3>
      <div className='card-holder'>
        {posts.map(post => (
          <Post key={post.id} author={post.author} text={post.text} likes={post.likes} />
        ))}
      </div>
      <Counter />
      <br /> <br /><br />
    </>
  )
}

export default App;
