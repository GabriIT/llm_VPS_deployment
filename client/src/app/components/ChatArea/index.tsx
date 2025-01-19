"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import ChatInput from "@/app/components/ChatInput";
import { Thread } from "@/app/lib/definitions";

type ChatAreaProps = { thread: Thread };

export default function ChatArea({ thread }: ChatAreaProps) {
  return (
    <div className="flex-1 flex flex-col bg-gradient-to-br from-primary-50 to-primary-100">
      <header className="bg-white border-b border-primary-200 p-4 flex items-center gap-4">
        <Link href="/chat" className="hover:bg-primary-50 p-2 rounded-full transition-colors">
          <ArrowLeft size={20} className="text-primary-600" />
        </Link>
        <h1 className="text-xl font-semibold text-primary-900">{thread.name}</h1>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div className="max-w-2xl mx-auto space-y-6">
          {thread.messages && thread.messages.map((message, idx) => (
            <div key={idx} className={`flex ${message.ai ? 'justify-start' : 'justify-end'}`}>
              <div className={`max-w-md rounded-2xl p-4 ${
                message.ai 
                  ? 'bg-white shadow-md text-primary-900' 
                  : 'bg-primary-600 text-white'
              }`}>
                {message.content}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ChatInput id={thread.id} />
    </div>
  );
}
