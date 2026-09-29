function Post({ author, text, likes, onLike, onDelete }) {
  return (
    <div className="post-card">
      <div className="post-header">
        <strong>{author}</strong>
      </div>
      <p className="post-text">{text}</p>
      <div className="post-footer">
        <button onClick={onLike}>❤️ {likes}</button>
        <button className="delete-btn" onClick={onDelete}>Удалить</button>
      </div>
    </div>
  );
}

export default Post;
