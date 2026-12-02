import { useParams, useNavigate } from 'react-router-dom';
import { fetchPostById, updatePost, deletePost } from '@/api';
import { useState, useEffect } from 'react';
import './PostView.css';

export default function PostView({ onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [mode, setMode] = useState('view'); // 'view' или 'edit'
  const [post, setPost] = useState(null);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Функция загрузки поста
  const loadPost = async () => {
    try {
      setLoading(true);
      const data = await fetchPostById(id);
      setPost(data);
      setDraft(data.content);
    } catch (_) {
      console.error(_);
      alert('Не удалось загрузить пост');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPost();
  }, [id]);

   const handleSave = async () => {
  
    if (!draft.trim()) {
      setError('Текст не может быть пустым');
      return;
    }
    try {
      setLoading(true);
      await updatePost(id, draft.trim());
      setMode('view');
      setPost({ ...post, content: draft.trim() });
      setError('');

      if (typeof onUpdate === 'function') {
        onUpdate();
      }

        } catch (err) {
      console.error('Ошибка при сохранении:', err);    
      setError('Не удалось сохранить пост');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {

    if (!window.confirm('Удалить пост?')) return;
    try {
      setLoading(true);
      await deletePost(id);

      if (typeof onUpdate === 'function') {
        onUpdate();
      }

      navigate('/');

    } catch (err) {
      console.error('Ошибка при удалении:', err);
      setError('Не удалось удалить пост');
    } finally {
      setLoading(false)
    }
  };

  const handleCancelEdit = () => {
    setDraft(post?.content || '');
    setError('');
    setMode('view');
  };

  if (loading && !post) return <div className="loading">Загрузка...</div>;
  if (!post) return null;

  return (
    <div className="post-view-container">
      {/* Шапка поста */}
      <div className="post-header">
        <img 
          src="https://via.placeholder.com/48" 
          alt="Аватар автора" 
          className="avatar"
        />
        <div>
          <h3>Ильназ Гилязов</h3>
          <span className="role">Основатель группы</span>
        </div>
        <small className="time">
          {new Date(post.created).toLocaleString('ru-RU', {
            hour: '2-digit',
            minute: '2-digit',
            day: 'numeric',
            month: 'short'
          })}
        </small>
      </div>

      {/* Контент: просмотр или редактирование */}
      {mode === 'view' ? (
        <>
          <h2 className="post-title">{post.content}</h2>
          <div className="actions">
            <button 
              onClick={() => setMode('edit')} 
              className="btn-edit"
            >
              Изменить
            </button>
            <button 
              onClick={handleDelete} 
              className="btn-delete"
            >
              Удалить
            </button>
          </div>
        </>
      ) : (
        <>
          <textarea
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              setError('');
            }} 
            rows={6}
            className="edit-textarea"
            placeholder="Введите текст поста..."
            disabled={loading}
          />
          {error && <div className="error-message">{error}</div>}
          
          <div className="edit-actions">
            <button 
              onClick={handleSave} 
              disabled={loading || !draft.trim()}
              className="btn-save"
            >
              {loading ? 'Сохранение...' : 'Сохранить'}
            </button>
            <button 
              onClick={handleCancelEdit} 
              className="btn-cancel"
              disabled={loading}
            >
              ❌ Отмена
            </button>
          </div>
        </>
      )}
    </div>
  );
}