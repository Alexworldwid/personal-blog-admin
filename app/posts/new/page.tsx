import PostForm from "@/components/PostForm";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export  default async function NewPostPage() {
    const user = await getCurrentUser();
    
    if (!user || user.role !== "ADMIN") {
    redirect("/login");
    }

    return (
        <main className="max-w-3xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-6">
            Create Post
        </h1>

        <PostForm />
        </main>
    );
}