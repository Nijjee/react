 import Like from './Like.jsx';
function UserCard({ title, description }) {
  return (
    <div className="card">
      <h2>{title} </h2>
      <p>{description}</p>
      <Like />
    </div>
  );
}

export default UserCard