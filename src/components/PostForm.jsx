import { useNavigate } from 'react-router-dom';
import { createPost } from '../api';
import { useState } from 'react';

export default function PostForm() {
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createPost(content);
      navigate('/');
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-container">
      <form onSubmit={handleSubmit}>
        <textarea 
          value={content} 
          onChange={(e) => setContent(e.target.value)} 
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
