function Post({ author, text, likes }) {
  return (
    <div className="post-card">
      <div className="post-header">
        <strong>{author}</strong>
      </div>
      <p className="post-text">{text}</p>
      <div className="post-footer">
        <span>❤️ {likes}</span>
      </div>
    </div>
  );
}

export default Post;
