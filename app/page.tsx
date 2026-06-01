import PostCard from "@/components/PostCard";
import { getPosts } from "@/lib/api";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";

export default async function Home() {
  const user = await getCurrentUser();

  if (!user || user.role !== "ADMIN") {
    redirect("/login");
  }

  const posts = await getPosts();
  console.log("posts", posts);


  return (
    <main className="flex flex-col justify-between h-screen">
      <div className="space-y-6">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
          />
        ))}
      </div>
      <div>
        <Link href="/posts/new"  className="bg-black text-white px-4 py-2 rounded mt-4 w-fit">New Post</Link>
      </div>
    </main>
  );
}
