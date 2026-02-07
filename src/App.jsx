import { useState, useEffect } from 'react'; // useEffect 추가
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import './App.css';

function App() {
  // 1. 초기값 설정: LocalStorage에 데이터가 있으면 가져오고, 없으면 빈 배열([]) 사용
  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem('my-board-posts');
    return savedPosts ? JSON.parse(savedPosts) : [];
  });

  const navigate = useNavigate();

  // 2. 데이터 저장: posts가 변경될 때마다 실행
  useEffect(() => {
    localStorage.setItem('my-board-posts', JSON.stringify(posts));
  }, [posts]);

  const addPost = (newPost) => {
    setPosts([newPost, ...posts]);
    navigate('/');
  };

  const deletePost = (id) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      setPosts(posts.filter(post => post.id !== id));
    }
  };

  return (
    <div className="container">
      <nav>
        <Link to="/">목록보기</Link>
        <Link to="/write">글쓰기</Link>
      </nav>
      <hr />
      <Routes>
        <Route path="/" element={<PostList posts={posts} onDelete={deletePost} />} />
        <Route path="/write" element={<PostForm onAdd={addPost} />} />
      </Routes>
    </div>
  );
}

export default App;