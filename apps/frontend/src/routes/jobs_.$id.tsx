import { api } from '#/utils/api'
import { useChat } from '@anvia/react';
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export const Route = createFileRoute('/jobs_/$id')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const response = await api.job[':id'].$get({ param: { id: params.id }});
    const data = await response.json();
    return data;
  }
})

function RouteComponent() {
  const { id } = Route.useParams();
  const job = Route.useLoaderData().data;
  const [input, setInput] = useState("");
  
  const { send, messages } = useChat({
    endpoint: `http://localhost:8000/chat/${id}`,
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
                  <div className="chat-bubble">
                    <ReactMarkdown
                      components={{
                        // Paragraphs
                        p: ({node, ...props}) => <p className="mb-3 leading-relaxed" {...props} />,
                        
                        // Headers
                        h1: ({node, ...props}) => <h1 className="text-2xl font-bold mb-3 mt-4" {...props} />,
                        h2: ({node, ...props}) => <h2 className="text-xl font-bold mb-2 mt-3" {...props} />,
                        h3: ({node, ...props}) => <h3 className="text-lg font-semibold mb-2 mt-3" {...props} />,
                        
                        // Lists
                        ul: ({node, ...props}) => <ul className="list-disc list-inside mb-3 space-y-1" {...props} />,
                        ol: ({node, ...props}) => <ol className="list-decimal list-inside mb-3 space-y-1" {...props} />,
                        li: ({node, ...props}) => <li className="ml-2" {...props} />,
                        
                        // Inline styling
                        strong: ({node, ...props}) => <strong className="font-bold text-white" {...props} />,
                        em: ({node, ...props}) => <em className="italic" {...props} />,
                        
                        // Blockquotes
                        blockquote: ({node, ...props}) => (
                          <blockquote className="border-l-4 border-gray-600 pl-4 py-2 my-3 italic text-gray-300" {...props} />
                        ),
                        
                        // Horizontal rule
                        hr: ({node, ...props}) => <hr className="my-4 border-gray-600" {...props} />,
                      }}
                    >
                      {p.text}
                    </ReactMarkdown>
                  </div>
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
            disabled={!job?.promptresult}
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
