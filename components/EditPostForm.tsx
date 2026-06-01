"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Post } from "@/types";

interface EditPostFormProps {
  post: Post;
}

export default function EditPostForm({
  post,
}: EditPostFormProps) {
  const router = useRouter();

  const [title, setTitle] =
    useState(post.title);

  const [excerpt, setExcerpt] =
    useState(post.excerpt ?? "");

  const [content, setContent] =
    useState(post.content ?? "");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:3001/posts/${post.id}`,
        {
          method: "PUT",

          credentials: "include",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            title,
            excerpt,
            content,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message
        );
      }

      router.push("/");
      router.refresh();

    } catch (error) {
      if (
        error instanceof Error
      ) {
        setError(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <input
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
        className="w-full border p-3"
      />

      <input
        value={excerpt}
        onChange={(e) =>
          setExcerpt(
            e.target.value
          )
        }
        className="w-full border p-3"
      />

      <textarea
        rows={10}
        value={content}
        onChange={(e) =>
          setContent(
            e.target.value
          )
        }
        className="w-full border p-3"
      />

      {error && (
        <p className="text-red-500">
          {error}
        </p>
      )}

      <button
        disabled={loading}
        className="bg-black text-white px-4 py-2"
      >
        {loading
          ? "Saving..."
          : "Save Changes"}
      </button>
    </form>
  );
}