"use client";

import { Plus, Edit2, X, LogOut, Search, Sparkles, Settings, MessageSquare } from "lucide-react";

import { createThread, renameThread, deleteThread } from "@/app/actions/chat";
import { ThreadLight } from "@/app/lib/definitions";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "@/app/actions/auth";

type SideBarProps = { id?: string; threads: ThreadLight[] };

export default function SideBar({ id, threads }: SideBarProps) {
  // const isSideBarOpen = useState(true)[0];

  const [editingThreadIdx, setEditingThreadIdx] = useState(-1);
  const [editingThreadName, setEditingThreadName] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const [localThreads, setLocalThreads] = useState(threads);

  const editInputRef = useRef<HTMLInputElement>(null);
  const userSettingsRef = useRef<HTMLDivElement>(null);

  const email = "alice@gmail.com"

  const router = useRouter();

  async function handleRenameThread(threadIdx: number) {
    const thread = { ...localThreads[threadIdx], name: editingThreadName };
    await renameThread(thread.id, editingThreadName);

    if (threadIdx === localThreads.length - 1) {
      setLocalThreads([thread, ...localThreads.slice(0, threadIdx)]);
    } else {
      setLocalThreads([
        thread,
        ...localThreads.slice(0, threadIdx),
        ...localThreads.slice(threadIdx + 1),
      ]);
    }
  }

  async function handleCreateThread() {
    const { id, name } = await createThread();
    setLocalThreads((prev) => [{ id, name, messages: [] }, ...prev]);
  }

  async function handleStartRenamingThread(
    threadIdx: number,
    threadName: string
  ) {
    setEditingThreadIdx(threadIdx);
    setEditingThreadName(threadName);
  }

  async function handleFinishRenamingThread() {
    if (editingThreadIdx != -1) {
      await handleRenameThread(editingThreadIdx);

      setEditingThreadIdx(-1);
      setEditingThreadName("");
    }
  }

  async function handleDeleteThread(threadIdx: number) {
    const thread = localThreads[threadIdx];
    await deleteThread(thread.id);

    if (threadIdx == localThreads.length - 1) {
      setLocalThreads(localThreads.slice(0, threadIdx));
    } else {
      setLocalThreads([
        ...localThreads.slice(0, threadIdx),
        ...localThreads.slice(threadIdx + 1),
      ]);
    }
  }

  useEffect(() => {
    function handleClickOutside(event: Event) {
      if (showDropdown && userSettingsRef.current && !userSettingsRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }

    // Bind the event listener
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      // Unbind the event listener on clean up
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [userSettingsRef, showDropdown]);

  return (
    <div className="w-72 bg-white border-r border-primary-200 flex flex-col h-full">
      {/* Header with search */}
      <div className="p-4 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-400" size={16} />
          <input
            type="text"
            placeholder="Search chats..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-primary-50 rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20"
          />
        </div>
      </div>

      {/* Quick actions */}
      <div className="px-3 pb-3 flex gap-2">
        <button onClick={handleCreateThread} className="flex-1 bg-primary-600 hover:bg-primary-700 text-white rounded-lg py-2 px-4 text-sm font-medium flex items-center justify-center gap-1">
          <Plus size={16} />
          <span>New</span>
        </button>
        <button className="flex-1 border border-primary-200 hover:bg-primary-50 rounded-lg py-2 px-4 text-sm font-medium text-primary-700 flex items-center justify-center gap-1">
          <Sparkles size={16} />
          <span>AI Chat</span>
        </button>
      </div>

      {/* Chat list */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-3 py-2">
          <div className="text-xs font-medium text-primary-500 px-3 pb-2">RECENT CHATS</div>
          {localThreads.map((thread, idx) => (
            <div
              key={thread.id}
              onClick={() => router.push(`/chat/${thread.id}`)}
              className={`flex items-center gap-3 p-3 rounded-lg group transition-colors hover:cursor-pointer ${
                id === thread.id ? "bg-primary-100" : "hover:bg-primary-50"
              }`}
            >
              <MessageSquare size={16} className="text-primary-400" />
              {editingThreadIdx === idx ? (
                <input
                  autoFocus
                  ref={editInputRef}
                  value={editingThreadName}
                  onChange={(e) => setEditingThreadName(e.target.value)}
                  onBlur={handleFinishRenamingThread}
                  onKeyUp={(e) => e.key === "Enter" && handleFinishRenamingThread()}
                  className="text-primary-900 flex-1 bg-transparent text-sm"
                />
              ) : (
                <span className="truncate flex-1 text-sm text-primary-900">
                  {thread.name}
                </span>
              )}
              <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStartRenamingThread(idx, thread.name);
                  }}
                  className="p-1 hover:bg-primary-100 rounded"
                >
                  <Edit2 size={14} className="text-primary-600" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteThread(idx);
                  }}
                  className="p-1 hover:bg-primary-100 rounded"
                >
                  <X size={14} className="text-primary-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Profile section */}
      <div ref={userSettingsRef} className="border-t border-primary-200 p-3">
        <div onClick={() => setShowDropdown(!showDropdown)} className="relative">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-primary-50 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center font-medium">
              {email[0].toUpperCase()}
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-primary-900 truncate">
                {email}
              </div>
            </div>
            <Settings size={16} className="text-primary-400" />
          </div>
          
          {/* Dropdown menu */}
          <div className={`${showDropdown ? "block" : "hidden"} absolute bottom-full left-0 w-full p-1 mb-2`}>
            <div className="bg-white rounded-lg shadow-lg border border-primary-200">
              <button 
                onClick={signOut}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-primary-50 rounded-lg"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
