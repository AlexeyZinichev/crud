import { useNavigate } from 'react-router-dom';
import { createPost } from '../api';
import { useState } from 'react';

export default function PostForm() {
  const navigate = useNavigate();
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      await createPost(text);
      navigate('/');
    } catch {
      alert('Ошибка при создании');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-container">
      <form onSubmit={handleSubmit}>
        <textarea 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          placeholder="Введите текст поста..."
          required
        />
        <div className="actions">
          <button type="submit" disabled={loading}>{loading ? 'Публикация...' : 'Опубликовать'}</button>
          <button type="button" onClick={() => navigate('/')}>❌</button>
        </div>
      </form>
    </div>
  );
}
