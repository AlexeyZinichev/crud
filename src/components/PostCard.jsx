import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <Link to={`/posts/${post.id}`} className="post-card-link">
      <div className="post-card">
        <img src="https://via.placeholder.com/50" alt="Avatar" className="avatar" />
        <div>
          <h3>Автор</h3>
          <p>{post.content}</p>
          <span className="date">{new Date(post.created).toLocaleString()}</span>
        </div>
      </div>
    </Link>
  );
}
