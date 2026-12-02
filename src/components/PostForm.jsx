import { useState } from 'react';

function PostForm({ onAddPost }) {
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');

  function handler(event) {
    event.preventDefault();
    onAddPost(author, text);
    setAuthor('');
    setText('');
  }

  return (
    <div className="post-card">
      <form onSubmit={handler}>
        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Имя автора"
          required
        />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Напиши что-нибудь..."
          required
        />
        <button type="submit">Опубликовать</button>
      </form>
    </div>
  );
}

export default PostForm;
