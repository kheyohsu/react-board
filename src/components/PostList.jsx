import PostItem from './PostItem';

function PostList({ posts, onDelete }) {
  return (
    <ul>
      {posts.map((post) => (
        <PostItem key={post.id} post={post} onDelete={onDelete} />
      ))}
    </ul>
  );
}
export default PostList;