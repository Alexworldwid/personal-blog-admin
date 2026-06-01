import Link from "next/link";

import { Post } from "@/types";
import PublishButton from "./PublishButton";
import DeleteButton from "./DeletePostButton";





interface PostCardProps {
  post: Post;
}



export default function PostCard({
  post,
}: PostCardProps) {
  return (
    <div className="border rounded-lg p-6 flex flex-col gap-4">
      <h2 className="text-2xl font-semibold">
        {post.title}
      </h2>

      <p className="text-gray-600 mt-2">
        {post.excerpt}
      </p>

      <PublishButton
        postId={post.id}
        published={post.published}
      />

      <div className="flex items-center gap-4">
        <Link
          href={`/posts/${post.id}/edit`}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Edit
        </Link>

        <DeleteButton
          postId={post.id}
        />
      </div>

      <Link
        href={`/posts/${post.id}`}
        className="inline-block mt-4 text-blue-600"
      >
        Read More
      </Link>
    </div>
  );
}