"use client";

import { useRouter } from "next/navigation";



interface PublishButtonProps {
  postId: number;

  published: boolean;
}



export default function PublishButton({
  postId,
  published,
}: PublishButtonProps) {
  const router = useRouter();



  const handleToggle =
    async () => {
      await fetch(
        `http://localhost:3001/posts/${postId}/publish`,
        {
          method: "PATCH",

          credentials:
            "include",
        }
      );

      router.refresh();
    };



  return (
    <button
      onClick={handleToggle}
      className="bg-black text-white px-4 py-2 rounded mt-4 w-fit"
    >
      {published
        ? "Unpublish"
        : "Publish"}
    </button>
  );
}