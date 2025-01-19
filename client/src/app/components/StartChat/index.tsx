import { createThread } from "@/app/actions/chat";
import { redirect } from "next/navigation";

export default async function StartChat() {
  const startChat = async () => {
    "use server"
    const thread = await createThread();
    redirect(`/chat/${thread.id}`);
  };

  return (
    <form action={startChat}>
      <button
        type="submit"
        className="mt-8 px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg shadow-lg hover:bg-primary-700 transform transition-all hover:scale-105"
      >
        Start Your Next Chat
      </button>
    </form>
  );
}
