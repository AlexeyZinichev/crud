import { useNavigate } from 'react-router-dom';
import { createPost } from '@/api';
import { useState, useEffect } from 'react';
import './PostForm.css';

// Принимаем пропс onSuccess для обновления ленты
export default function PostForm({ onSuccess }) {
  const navigate = useNavigate();
  
  const [text, setText] = useState(() => {
    const draft = localStorage.getItem('draftPost');
    return draft ? draft : '';
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Сохранение черновика каждые 2 секунды
  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('draftPost', text);
    }, 2000);
    return () => clearTimeout(timer);
  }, [text]);

  const handleSubmit = async (e) => {
    console.log('Кнопка сработала!');
    e.preventDefault();
    
    if (!text.trim()) {
      setError('Пост должен содержать минимум 3 символа');
      return;
    }

    try {
      setLoading(true);
      await createPost(text.trim());
      
      // Вызываем функцию обновления списка из родителя!
      if (typeof onSuccess === 'function') {
        onSuccess(); // ← перезагружаем ленту новыми данными
      }
      
      localStorage.removeItem('draftPost'); // очищаем черновик
      navigate('/'); // возвращаемся на главную
    } catch (err) {
      console.error(err);
      setError('Ошибка при создании поста');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    localStorage.removeItem('draftPost');
    navigate('/');
  };

  return (
    <div className="post-form-container">
      <div className="form-header">
        <span className="active-tab">Публикация</span>
        <span>Фото/видео</span>
        <span>Прямой эфир</span>
        <span>Ещё</span>
        <button 
          className="close-btn" 
          onClick={handleCancel}
          aria-label="Закрыть"
        >
          ×
        </button>
      </div>

      <form onSubmit={handleSubmit} className="post-form-body">
  <div className="avatar-wrapper">
    <img 
      src="https://via.placeholder.com/48" 
      alt="Аватар" 
      className="avatar"
    />
  </div>
  
  <div className="input-wrapper">
    <textarea
      value={text} 
      onChange={(e) => {
        setText(e.target.value);
        setError('');
      }} 
      rows={6}
      className="post-input"
      placeholder="Напишите что-нибудь..."
      disabled={loading}
    />
    {error && <div className="error">{error}</div>}
  </div>

  {/* Кнопки теперь ВНУТРИ формы */}
  <div className="actions">
    <button 
      type="submit"
      disabled={loading || !text.trim()}
      className="publish-btn"
    >
      {loading ? 'Публикация...' : 'Опубликовать'}
    </button>
    <button 
      onClick={handleCancel} 
      className="cancel-btn"
      disabled={loading}
    >
      ❌ Отмена
    </button>
  </div>
</form>
    </div>
  );
}