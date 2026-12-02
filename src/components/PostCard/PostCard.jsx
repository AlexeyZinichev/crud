import { Link } from 'react-router-dom';
import './PostCard.css';

export default function PostCard({ post }) {
  return (
    <Link to={`/posts/${post.id}`} className="post-card-link">
      <div className="post-card">
        {/* Аватар */}
        <img 
          src="https://via.placeholder.com/64" 
          alt="Аватар автора" 
          className="post-avatar"
        />
        
        {/* Информация об авторе */}
        <div className="post-info">
          <div className="post-header">
            <span className="post-author">Ильназ Гилязов</span>
            <span className="post-role">Основатель группы</span>
          </div>
          <small className="post-time">
            {new Date(post.created).toLocaleString('ru-RU', {
              hour: '2-digit',
              minute: '2-digit',
              day: 'numeric',
              month: 'short'
            })}
          </small>
        </div>
        
        {/* Текст поста */}
        <h3 className="post-content">{post.content}</h3>
        
        {/* Действия */}
        <div className="post-actions">
          <button className="action-btn like-btn">
            👍 Нравится
          </button>
          <button className="action-btn comment-btn">
            💬 Комментировать
          </button>
        </div>
      </div>
    </Link>
  );
}