import { redirect } from "next/navigation";

// import { signOut } from "@/app/actions/auth";

export default function Home() {
  redirect('/chat');
}
