import { useState } from 'react';
import { useEffect } from 'react';
import Messages from './Messages.jsx';

function PostForm() {
  const [posts, setPosts] = useState([]);
  const [id, setId] = useState(0);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  

  function handler(event) {
    event.preventDefault();
    setId((id) => id + 1 );
    let newPost = {id: id, title: title, description: description}
    setPosts([...posts, newPost]);
  }

  useEffect(() => {
    console.log(posts);
  }, [posts]);



  return (
    <div>
        <form onSubmit={handler}>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Заголовок"
              required="true"
            />
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Описание"
            />

            <button type='submit'>Отправить</button>
        </form>
        <div>
        {posts.map((post) => (
          <Messages key={post.id} title={post.title} description={post.description} />
        ))}

        </div>
      
    </div>
  );
}

export default PostForm;