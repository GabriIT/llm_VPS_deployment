import ChatArea from "@/app/components/ChatArea";
import SideBar from "@/app/components/SideBar";

import { ThreadLight, ThreadNoId } from "@/app/lib/definitions";

import "@/app/lib/envConfig.ts";
import { cookies } from "next/headers";

type ChatProps = {
  params: Promise<{ id: string; }>;
};

// We will have a thread id as props
export default async function Chat({ params }: ChatProps) {
  const { id } = await params;
  const cookieStore = await cookies();

  const threads: ThreadLight[] = await fetch(
    `${process.env.BACKEND_URL}/thread/all`, {
      headers: { Cookie: decodeURIComponent(cookieStore.toString()) },
    }
  ).then((res) => res.json());

  const thread: ThreadNoId = await fetch(
    `${process.env.BACKEND_URL}/thread/${id}`, {
      headers: { Cookie: decodeURIComponent(cookieStore.toString()) },
    }
  ).then((res) => res.json());

  return (
    <div className="flex h-screen bg-primary-50">
      <SideBar id={id} threads={threads} />
      <ChatArea thread={{...thread, id}} />
    </div>
  );
}
