import { useParams, useNavigate } from 'react-router-dom';
import { fetchPostById, updatePost, deletePost } from '../api';
import { useEffect, useState } from 'react';

export default function PostView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPost();
  }, [id]);

  const loadPost = async () => {
    setLoading(true);
    const data = await fetchPostById(id);
    setPost(data);
    setEditContent(data.content);
    setLoading(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Удалить пост?')) {
      await deletePost(id);
      navigate('/');
    }
  };

  const handleSave = async () => {
    setLoading(true);
    await updatePost(id, editContent);
    setPost({ ...post, content: editContent });
    setIsEditing(false);
    setLoading(false);
  };

  if (loading || !post) return <div>Загрузка...</div>;

  return (
    <div className="card-container">
      {!isEditing ? (
        <>
          <img src="https://via.placeholder.com/50" alt="Avatar" className="avatar" />
          <h3>Автор</h3>
          <p>{post.content}</p>
          <span className="date">{new Date(post.created).toLocaleString()}</span>
          <div className="actions">
            <button onClick={() => setIsEditing(true)}>Изменить</button>
            <button onClick={handleDelete} className="delete-btn">Удалить</button>
          </div>
        </>
      ) : (
        <>
          <textarea 
            value={editContent} 
            onChange={(e) => setEditContent(e.target.value)} 
          />
          <div className="actions">
            <button onClick={handleSave} disabled={loading}>Сохранить</button>
            <button onClick={() => setIsEditing(false)}>❌</button>
          </div>
        </>
      )}
    </div>
  );
}
