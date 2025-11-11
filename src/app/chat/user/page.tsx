"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";

export default function PublicChatPage() {
    const [input, setInput] = useState("");

    const { messages, sendMessage, status, error, stop } = useChat({
        transport: new DefaultChatTransport({
            api: "/api/pdf", // ini endpoint yang udah load file PDF dari admin
        }),
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        sendMessage({ text: input });
        setInput("");
    };

    return (
        <div className="flex flex-col w-full max-w-md pt-12 pb-36 mx-auto stretch">
            {error && <div className="text-red-500 mb-4">{error.message}</div>}

            {messages.map((message) => (
                <div key={message.id} className="mb-4">
                    <div className="font-semibold">
                        {message.role === "user" ? "Anda:" : "AI:"}
                    </div>
                    {message.parts.map((part, index) => {
                        if (part.type === "text") {
                            return (
                                <div
                                    key={`${message.id}-${index}`}
                                    className="whitespace-pre-wrap"
                                >
                                    {part.text}
                                </div>
                            );
                        }
                    })}
                </div>
            ))}

            {(status === "submitted" || status === "streaming") && (
                <div className="mb-4">
                    <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-400"></div>
                    </div>
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="fixed bottom-0 w-full max-w-md mx-auto left-0 right-0 p-4 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 shadow-lg"
            >
                <div className="flex gap-2 py-10">
                    <input
                        className="flex-1 dark:bg-zinc-800 p-2 border border-zinc-300 dark:border-zinc-700 rounded shadow-xl"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Tanya tentang layanan BPKPD..."
                    />
                    {status === "submitted" || status === "streaming" ? (
                        <button
                            onClick={stop}
                            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
                        >
                            Stop
                        </button>
                    ) : (
                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={status !== "ready"}
                        >
                            Kirim
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}
