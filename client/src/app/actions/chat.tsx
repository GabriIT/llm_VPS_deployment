"use server";

import { cookies } from "next/headers";

export async function createThread() {
  const cookieStore = await cookies();

  const name = "Untitled Thread"
  const response: { threadId: string } = await fetch(
    `${process.env.BACKEND_URL}/thread/create`, {
      method: "POST",
      headers: { Cookie: decodeURIComponent(cookieStore.toString()) },
      credentials: "include",
      body: JSON.stringify({ name })
    }
  ).then((res) => res.json());

  return { id: response.threadId, name }
}

export async function renameThread(id: string, name: string) {
  const cookieStore = await cookies();
  
  await fetch(
    `${process.env.BACKEND_URL}/thread/${id}/rename`, {
      method: "POST",
      headers: { Cookie: decodeURIComponent(cookieStore.toString()) },
      credentials: "include",
      body: JSON.stringify({ name })
    }
  );
}

export async function deleteThread(id: string) {
  const cookieStore = await cookies();
  
  await fetch(
    `${process.env.BACKEND_URL}/thread/${id}`, {
      method: "DELETE",
      headers: { Cookie: decodeURIComponent(cookieStore.toString()) },
      credentials: "include"
    }
  );
}

export async function sendMessage(id: string, text: string, file?: File) {
  const cookieStore = await cookies();

  console.log(file)
  
  await fetch(
    `${process.env.BACKEND_URL}/thread/${id}/prompt/send`, {
      method: "POST",
      headers: { Cookie: decodeURIComponent(cookieStore.toString()) },
      credentials: "include",
      body: JSON.stringify({ content: text })
    }
  );
}
