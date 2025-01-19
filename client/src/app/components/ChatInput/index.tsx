import { useRef, useState } from "react";

import { X, Send } from "lucide-react";
import { sendMessage } from "@/app/actions/chat";

type ChatInputProps = { id: string };

export default function ChatInput({ id }: ChatInputProps) {
  const [input, setInput] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (input.trim() || file) {
      sendMessage(id, input, file ?? undefined);

      setInput("");
      setFile(null);
    }
  };

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) setFile(selectedFile);
  }

  const removeFile = () => {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="p-4 bg-white border-t border-primary-200">
      {file && (
        <div className="flex items-center mb-2 bg-primary-100 rounded-full px-4 py-2">
          <span className="text-primary-900 truncate flex-1">{file.name}</span>
          <button
            onClick={removeFile}
            className="text-primary-900 hover:text-secondary-500 ml-2"
          >
            <X size={20} />
          </button>
        </div>
      )}
      <div className="flex space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-primary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
          placeholder="Type your message..."
        />
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          id="file-input"
        />
        {/* <label
          htmlFor="file-input"
          className="bg-primary-100 text-primary-600 rounded-full p-4 hover:bg-primary-200 cursor-pointer transition duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <Paperclip size={24} />
        </label> */}
        <button
          onClick={handleSend}
          className="bg-primary-600 text-white rounded-lg p-3 hover:bg-primary-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <Send size={24} />
        </button>
      </div>
    </div>
  );
}
