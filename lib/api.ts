import {Post} from "@/types";
const BASE_URL = "http://localhost:3001";
import { cookies } from "next/headers";



export async function getPosts(): Promise<Post[]> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  const response = await fetch(
    `${BASE_URL}/posts/all`,
    {
      cache: "no-store",

      headers: {
        Cookie: `token=${token?.value}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch posts: ${response.status}`
    );
  }

  const data = response.json();

  return data;
}

export async function getPost(
  id: string
): Promise<Post> {
  const response = await fetch(
    `${BASE_URL}/posts/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
        `Failed to fetch post: ${response.status}`
    );      
  }

  const data = await response.json();
  return data;
}

