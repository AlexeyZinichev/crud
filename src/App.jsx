import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import PostForm from './components/PostForm/PostForm';
import PostView from './components/PostView/PostView';
import PostCard from './components/PostCard/PostCard';
import { fetchPosts } from '@/api';
import { useEffect, useState } from 'react';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Функция загрузки постов с сервера
  const loadPosts = async () => {
    try {
      const data = await fetchPosts();
      setPosts(data);
    } catch (err) {
      console.error('Ошибка загрузки постов:', err);
    } finally {
      setLoading(false);
    }
  };

  // Загружаем посты при старте приложения
  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <Router>
      <div className="app">
        <header>
          <h1>Лента постов</h1>
          <Link to="/posts/new"><button>Создать пост</button></Link>
        </header>
        
        <Routes>
          {/* Главная страница - лента */}
          <Route path="/" element={
            loading ? <div>Загрузка...</div> : (
              <div className="posts-list">
                {posts.map(p => <PostCard key={p.id} post={p} />)}
              </div>
            )
          } />
          
          {/* Форма создания поста - передаём функцию обновления списка */}
          <Route 
            path="/posts/new" 
            element={<PostForm onSuccess={loadPosts} />}
          />
          
          {/* Просмотр отдельного поста */}
          <Route path="/posts/:id" element={<PostView onUpdate={loadPosts} />} />
        </Routes>
      </div>
    </Router>
  );
}