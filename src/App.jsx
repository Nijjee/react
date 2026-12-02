import { useState } from 'react'
import './App.css'
import ProfileCard from './components/ProfileCard.jsx';
import Counter from './components/Counter.jsx'
import PostForm from './components/PostForm.jsx'
import Post from './components/Post.jsx'

function App() {
  const [posts, setPosts] = useState([
    { id: 1, author: 'Анна Петрова', text: 'Какой чудесный день! Наконец-то выбралась на прогулку в парк.', likes: 12 },
    { id: 2, author: 'Максим Иванов', text: 'Кто хочет пойти завтра на концерт? Билеты ещё есть!', likes: 8 },
    { id: 3, author: 'Елена Смирнова', text: 'Приготовила новый рецепт пасты. Получилось невероятно вкусно! Делюсь секретом: главное — не жалеть чеснока 😉', likes: 24 }
  ]);

  // добавить пост
  function addPost(author, text) {
    const newPost = { id: Date.now(), author, text, likes: 0 };
    setPosts([newPost, ...posts]);
  }

  // удалить пост
  function deletePost(id) {
    setPosts(posts.filter(post => post.id !== id));
  }

  // лайкнуть пост
  function likePost(id) {
    setPosts(posts.map(post =>
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  }

  return (
    <>
      <h2>Профиль</h2>
      <ProfileCard />
      <h3>Напиши пост</h3>
      <div className='card-holder'>
        <PostForm onAddPost={addPost} />
      </div>
      <h3>Лента новостей</h3>
      <div className='card-holder'>
        {posts.map(post => (
          <Post
            key={post.id}
            author={post.author}
            text={post.text}
            likes={post.likes}
            onLike={() => likePost(post.id)}
            onDelete={() => deletePost(post.id)}
          />
        ))}
      </div>
      <Counter />
      <br /> <br /><br />
    </>
  )
}

export default App
