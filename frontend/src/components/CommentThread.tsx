import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Comment {
  id: number;
  content: string;
  author: { name: string };
  createdAt: string;
}

const CommentThread = ({ comments }: { comments: Comment[] }) => (
  <div className="space-y-3">
    {comments.map((comment) => (
      <div key={comment.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3">
        <div className="text-xs text-gray-500 mb-1 flex justify-between">
          <span>{comment.author.name}</span>
          <span>{new Date(comment.createdAt).toLocaleString()}</span>
        </div>
        <div className="prose dark:prose-invert text-sm max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{comment.content}</ReactMarkdown>
        </div>
      </div>
    ))}
  </div>
);

export default CommentThread;
