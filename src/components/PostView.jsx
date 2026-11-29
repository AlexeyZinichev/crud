import { useParams, useNavigate } from 'react-router-dom';
import { fetchPostById, updatePost, deletePost } from '../api';
import { useEffect, useState } from 'react';

export default function PostView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [editText, setEditText] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPost();
  }, [id]);

  const loadPost = async () => {
    setLoading(true);
    const data = await fetchPostById(id);
    setPost(data);
    setEditText(data.content);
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
    await updatePost(id, editText);
    setPost({ ...post, content: editText });
    setIsEdit(false);
    setLoading(false);
  };

  if (loading || !post) return <div>Загрузка...</div>;

  return (
    <div className="card-container">
      {!isEdit ? (
        <>
          <img alt="Аватар" id="01a22593-c49d-7371-939d-1757224cea42" />
          <h3>Автор</h3>
          <p>{post.content}</p>
          <span>{new Date(post.created).toLocaleString()}</span>
          <div className="actions">
            <button onClick={() => setIsEdit(true)}>Изменить</button>
            <button onClick={handleDelete} className="delete-btn">Удалить</button>
          </div>
        </>
      ) : (
        <>
          <textarea 
            value={editText} 
            onChange={(e) => setEditText(e.target.value)} 
          />
          <div className="actions">
            <button onClick={handleSave} disabled={loading}>Сохранить</button>
            <button onClick={() => setIsEdit(false)}>❌</button>
          </div>
        </>
      )}
    </div>
  );
}
