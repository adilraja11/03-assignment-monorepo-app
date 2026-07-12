import { api } from '#/utils/api'
import { useChat } from '@anvia/react';
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';

export const Route = createFileRoute('/jobs_/$id')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const response = await api.job[':id'].$get({ param: { id: params.id }});
    const data = await response.json();
    return data;
  }
})

function RouteComponent() {
  const job = Route.useLoaderData().data;
  const [input, setInput] = useState("");
  
  const { send, messages } = useChat({
    endpoint: "http://localhost:8000/chat",
  });

  return <div className="min-h-screen flex flex-col m-auto max-w-3xl">
    <h2 className="text-3xl font-bold mt-8 mb-2">{job?.jobTitle}</h2>
    <div className="flex flex-col gap-1">
      <p>{job?.company}</p>
      <p>{job?.location}</p>
      <p>{job?.description}</p>
      <p>{job?.qualifications}</p>
    </div>
    <div className="flex-1 flex flex-col justify-between py-8">
        <div className="mb-4">
          {messages.map((message) => {
            return message.parts.map((p) => {
              return p.type === "text" ? (
                <div
                  className={message.role === "user" ? "chat chat-end" : "chat chat-start"}
                >
                  <div className="chat-header mb-1">{message.role === "user" ? "User" : "AI Assistant"}</div>
                  <div className="chat-bubble">{p.text}</div>
                </div>
              ) : (
                ""
              );
            });
          })}
        </div>

        <div className="flex border p-4 rounded-lg border-gray-200">
          <input
            onChange={(e) => setInput(e.target.value)}
            className="block outline-none w-full"
            placeholder="Chat anything in here!"
            value={input}
          />
          <button
            className="btn btn-primary rounded-lg"
            onClick={() => {
              send(input);
              setInput("");
            }}
          >
            Send
          </button>
        </div>
      </div>
  </div>
}
