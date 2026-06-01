import { cookies } from "next/headers";

const BASE_URL =
  "http://localhost:3001";



export async function getCurrentUser() {

  const cookieStore =
    await cookies();

  const token =
    cookieStore.get("token");

  const response = await fetch(
    `${BASE_URL}/auth/me`,
    {
      headers: {
        Cookie: `token=${token?.value}`,
      },

      cache: "no-store",
    }
  );

  if (!response.ok) {
    return null;
  }

  const data =
    await response.json();

  return data.user;
}