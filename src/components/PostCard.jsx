export default function PostCard({ post }) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
      <div className="flex items-start space-x-4">
        <img
          src={post.avatar}
          alt={`${post.author}'s avatar`}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-lg font-semibold text-gray-900">{post.author}</h4>
            <span className="text-xs text-gray-400">{post.timestamp}</span>
          </div>
          <p className="text-gray-700 text-sm mb-2">{post.content}</p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm text-gray-500">{post.category}</span>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>👍 {post.likes}</span>
              <span>💬 {post.comments}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
