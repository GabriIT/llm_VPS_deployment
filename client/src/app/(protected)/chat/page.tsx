import SideBar from "@/app/components/SideBar";
import StartChat from "@/app/components/StartChat";

import { ThreadLight } from "@/app/lib/definitions";

import "@/app/lib/envConfig.ts";
import { cookies } from "next/headers";

export default async function Chat() {
  const cookieStore = await cookies();

  const threads: ThreadLight[] = await fetch(
    `${process.env.BACKEND_URL}/thread/all`, {
      headers: { Cookie: decodeURIComponent(cookieStore.toString()) },
    }
  ).then((res) => res.json());

  return (
    <div className="flex h-screen bg-primary-50">
      <SideBar threads={threads} />
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-2xl w-full space-y-8 text-center">
          <h1 className="text-4xl font-bold text-primary-900">Welcome to Eutop</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 bg-white rounded-xl shadow-md">
              <div className="text-primary-600 mb-4">
                <svg className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Lightning Fast</h3>
              <p className="text-primary-600">Get instant responses powered by advanced AI</p>
            </div>
            
            <div className="p-6 bg-white rounded-xl shadow-md">
              <div className="text-primary-600 mb-4">
                <svg className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Secure</h3>
              <p className="text-primary-600">EUTOP conversations are private and encrypted</p>
            </div>
            
            <div className="p-6 bg-white rounded-xl shadow-md">
              <div className="text-primary-600 mb-4">
                <svg className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Versatile</h3>
              <p className="text-primary-600">Handle any task with smart capabilities</p>
            </div>
          </div>

          <StartChat />
          
          <p className="text-primary-600 mt-4">
            Experience the future of AI conversation
          </p>
        </div>
      </div>
    </div>
  );
}
