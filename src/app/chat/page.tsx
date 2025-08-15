"use client";
import AnimatedIcon from "@/components/AnimatedIcon";
import React from "react";
import waiting from "../../assets/waiting.json";

const Chat = () => {
  const [input, setInput] = React.useState("");
  const [messages, setMessages] = React.useState<
    { role: "user" | "bot"; text: string }[]
  >([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [streaming, setStreaming] = React.useState(false);
  const [stream, setStream] = React.useState(false);

  const handleChat = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError(null);

    setMessages((prev) => [...prev, { role: "user", text: input }]);
    const currentInput = input;
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [currentInput] }),
      });

      if (!res.ok) throw new Error("Failed to fetch response");

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: data.message || String(data) },
      ]);
    } catch (err: any) {
      setError(err.message || "An error occurred while fetching the response.");
      console.error("error--->", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStreamChat = async () => {
    if (!input.trim()) return;
    setStreaming(true);
    setMessages((prev) => [...prev, { role: "user", text: input }]);
    const currentInput = input;
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: currentInput, stream: true }),
      });

      if (!res.ok) throw new Error("Failed to fetch response");

      const reader = res.body?.getReader();
      if (!reader) return;

      const decoder = new TextDecoder();
      let botMessage = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        botMessage += decoder.decode(value, { stream: true });

        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last?.role === "bot") {
            return [...prev.slice(0, -1), { role: "bot", text: botMessage }];
          } else {
            return [...prev, { role: "bot", text: botMessage }];
          }
        });
      }
    } catch (err) {
      console.error("Error in streaming chat:", err);
    } finally {
      setStreaming(false);
    }
  };

  return (
    <div className="h-screen flex justify-center items-center relative px-[25%]">
      <div className="fixed top-12 w-full flex justify-center items-center">
        <p className="text-xl font-semibold border-2 border-gray-600/50 shadow-sm shadow-blue-500 rounded-full px-8 py-2">
          Talk Smith
        </p>
      </div>

      <div className="w-full h-full flex flex-col justify-center items-start">
        <div className="border-2 border-gray-700/50 h-[60%] w-full rounded-3xl flex flex-col p-4 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="flex flex-col justify-center items-center text-center w-full h-full">
              <AnimatedIcon animationData={waiting} />
              <p className="text-gray-500">Waiting for you to ask something</p>
            </div>
          ) : (
            messages.map((m, idx) => (
              <div
                key={idx}
                className={`my-2 p-2 rounded-lg max-w-[80%] ${
                  m.role === "user"
                    ? "bg-blue-500 text-white self-end"
                    : "bg-gray-300 text-black self-start"
                }`}
              >
                {m.text}
              </div>
            ))
          )}
          {loading && <p className="text-gray-500">Thinking...</p>}
          {error && <p className="text-red-500">{error}</p>}
        </div>

        <div className="pt-2">
          <label className="flex items-center gap-2 border-2 border-gray-800 p-2 rounded-xl cursor-pointer">
            <input
              checked={stream}
              onChange={(e) => setStream(e.target.checked)}
              type="checkbox"
              className="h-5 w-5 cursor-pointer accent-blue-500 rounded border-gray-300"
            />
            <p className="text-gray-500 font-medium">Stream Response</p>
          </label>
        </div>
      </div>

      <div className="fixed bottom-12 w-full flex justify-center items-center">
        <div className="flex justify-between w-full max-w-2xl p-2 rounded-full shadow-sm shadow-gray-500/50">
          <input
            type="text"
            maxLength={200}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything..."
            className="outline-none border-2 border-gray-700 w-[80%] px-4 py-2 h-12 rounded-full shadow-md"
          />
          <button
            onClick={stream ? handleStreamChat : handleChat}
            className="cursor-pointer w-[18%] bg-blue-500/50 text-white rounded-full hover:bg-blue-600 transition-colors font-semibold"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
