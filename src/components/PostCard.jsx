import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <Link to={`/posts/${post.id}`} className="post-card-link">
      <div className="post-card">
        <img alt="Аватар" id="01a22593-89e1-7f9d-83ea-ca004b94c4e5" />
        <div>
          <h4>Автор</h4>
          <p>{post.content}</p>
          <small>{new Date(post.created).toLocaleString()}</small>
        </div>
      </div>
    </Link>
  );
}
