import { useChat } from "@anvia/react";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const [input, setInput] = useState("");

  const { send, messages } = useChat({
    endpoint: "http://localhost:8000/chat",
  });

  return (
    <div className="h-screen flex flex-col max-w-2xl m-auto py-4">
      <div className="flex-1">
        {messages.map((message) => {
          return message.parts.map((p) => {
            return p.type === "text" ? (
              <div
                className={message.role === "user" ? "text-right" : "text-left"}
              >
                {p.text}
              </div>
            ) : (
              ""
            );
          });
        })}
      </div>

      <div className="border p-4 rounded-lg border-gray-200">
        <input
          onChange={(e) => setInput(e.target.value)}
          className="block outline-none w-full"
        />
        <button
          className="bg-black text-white font-semibold rounded-full px-4 py-2"
          onClick={() => {
            send(input);
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
