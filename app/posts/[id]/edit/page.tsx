import { getPost } from "@/lib/api";
import EditPostForm from "@/components/EditPostForm";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditPage({
  params,
}: PageProps) {
    const user = await getCurrentUser();

    if (!user || user.role !== "ADMIN") {
    redirect("/login");
    }
  const { id } = await params;

  const post = await getPost(id);

  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Edit Post
      </h1>

      <EditPostForm post={post} />
    </main>
  );
}