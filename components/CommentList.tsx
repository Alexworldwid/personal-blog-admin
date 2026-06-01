import { Comment } from "@/types";



interface CommentListProps {
  comments: Comment[];
}



export default function CommentList({
  comments,
}: CommentListProps) {
  return (
    <div className="space-y-4">
      {comments && comments.map((comment) => (
        <div
          key={comment.id}
          className="border rounded p-4"
        >
          <p>{comment.content}</p>

          <p className="text-sm text-gray-500 mt-2">
            By {comment.author.name}
          </p>
        </div>
      ))}
    </div>
  );
}