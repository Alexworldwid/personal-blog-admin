"use client";

import { useRouter } from "next/navigation";

interface DeleteButtonProps {
  postId: number;
}

export default function DeleteButton({
  postId,
}: DeleteButtonProps) {
  const router = useRouter();

  const handleDelete =
    async () => {
      const confirmed =
        window.confirm(
          "Delete this post?"
        );

      if (!confirmed) {
        return;
      }

      const response =
        await fetch(
          `http://localhost:3001/posts/${postId}`,
          {
            method: "DELETE",

            credentials:
              "include",
          }
        );

      if (!response.ok) {
        alert(
          "Failed to delete post"
        );
        return;
      }

      router.refresh();
    };

  return (
    <button
      onClick={handleDelete}
      className="bg-red-500 text-white px-4 py-2 rounded"
    >
      Delete
    </button>
  );
}