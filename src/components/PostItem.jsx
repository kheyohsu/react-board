function PostItem({ post, onDelete }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>{post.title}</h3>
        <button className="delete-btn" onClick={() => onDelete(post.id)}>삭제</button>
      </div>
      <p>{post.content}</p>
    </div>
  );
}

export default PostItem; // 이 줄이 반드시 있어야 합니다!