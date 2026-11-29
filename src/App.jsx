import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import PostForm from './components/PostForm';
import PostView from './components/PostView';
import { fetchPosts } from './api';
import { useEffect, useState } from 'react';
import PostCard from './components/PostCard';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts().then(setPosts).finally(() => setLoading(false));
  }, []);

  return (
    <Router>
      <div className="app">
        <header>
          <h1>Лента постов</h1>
          <Link to="/posts/new"><button>Создать пост</button></Link>
        </header>
        
        <Routes>
          <Route path="/" element={
            loading ? <div>Загрузка...</div> : (
              <div className="posts-list">
                {posts.map(p => <PostCard key={p.id} post={p} />)}
              </div>
            )
          } />
          <Route path="/posts/new" element={<PostForm />} />
          <Route path="/posts/:id(\d+)" element={<PostView />} />
        </Routes>
      </div>
    </Router>
  );
}
