import { useEffect, useRef, useState } from "react";

import DashboardLayout from "../components/DashboardLayout";
import { sendMessage } from "../services/chatApi";

import {
  Bot,
  User,
  Send,
  Sparkles,
  Plus,
  Trash2,
  LoaderCircle,
  AlertCircle,
  Paperclip,
  FileText,
  X,
  BriefcaseBusiness,
} from "lucide-react";

const suggestions = [
  "What are the candidate's strongest technical skills?",
  "Tell me about the candidate's projects.",
  "Does the candidate have professional experience?",
  "What technologies has the candidate worked with?",
];

function Chats() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [jdFile, setJdFile] = useState(null);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    const extension = file.name.split(".").pop().toLowerCase();

    if (!["pdf", "docx"].includes(extension)) {
      setError("Please upload a PDF or DOCX file.");
      event.target.value = "";
      return;
    }

    setJdFile(file);
    setError("");
  }

  function removeJD() {
    setJdFile(null);

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  }

  async function handleSend(text = input) {
    const question = text.trim();

    if (!question || loading) return;

    setInput("");
    setError("");
    setLoading(true);

    const conversationHistory = messages
      .filter((message) => message.content.trim())
      .map((message) => ({
        role: message.role,
        content: message.content,
      }));

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: question,
    };

    const assistantId = Date.now() + 1;

    setMessages((previous) => [
      ...previous,
      userMessage,
      {
        id: assistantId,
        role: "assistant",
        content: "",
      },
    ]);

    try {
      await sendMessage(
        question,
        (chunk) => {
          setMessages((previous) =>
            previous.map((message) =>
              message.id === assistantId
                ? {
                    ...message,
                    content: message.content + chunk,
                  }
                : message,
            ),
          );
        },
        jdFile,
        conversationHistory,
      );
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");

      setMessages((previous) =>
        previous.filter(
          (message) =>
            message.id !== assistantId && message.id !== userMessage.id,
        ),
      );
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function clearChat() {
    if (loading) return;

    setMessages([]);
    setError("");
    setInput("");
  }

  return (
    <DashboardLayout
      title="AI Recruiter Chat"
      subtitle="Your intelligent candidate conversation assistant"
    >
      <div className="mx-auto flex h-[calc(100vh-150px)] max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 md:px-7">
          <div className="flex items-center gap-3">
            <div className="relative rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 p-3 text-white">
              <Bot size={22} />

              <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
            </div>

            <div>
              <h2 className="text-sm font-bold text-slate-800">
                CareerPilot Assistant
              </h2>

              <p className="mt-1 text-xs text-emerald-600">
                AI assistant · Resume grounded
              </p>
            </div>
          </div>

          <button
            onClick={clearChat}
            disabled={loading || messages.length === 0}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-500 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 size={15} />
            <span className="hidden sm:block">Clear chat</span>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto bg-[#fafbff] px-4 py-6 md:px-8">
          {messages.length === 0 ? (
            <div className="mx-auto flex min-h-full max-w-2xl flex-col items-center justify-center text-center">
              <div className="mb-5 rounded-2xl bg-violet-100 p-5 text-violet-700">
                <Sparkles size={35} />
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-slate-800 md:text-3xl">
                Let's talk about the candidate.
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500">
                Ask questions about skills, projects, education, internships and
                experience. I'll answer using the candidate's resume.
              </p>

              <div className="mt-9 w-full">
                <p className="mb-3 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
                  Suggested questions
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => handleSend(suggestion)}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left text-sm text-slate-600 transition hover:border-violet-300 hover:bg-violet-50/50 hover:text-violet-700"
                    >
                      <span>{suggestion}</span>

                      <Plus
                        size={17}
                        className="shrink-0 text-slate-400 group-hover:text-violet-600"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center gap-2 rounded-xl border border-violet-100 bg-violet-50 px-4 py-3 text-xs text-violet-700">
                <BriefcaseBusiness size={16} />
                You can optionally upload a Job Description below.
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-7">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      message.role === "user"
                        ? "bg-slate-200 text-slate-700"
                        : "bg-violet-600 text-white"
                    }`}
                  >
                    {message.role === "user" ? (
                      <User size={18} />
                    ) : (
                      <Bot size={19} />
                    )}
                  </div>

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 ${
                      message.role === "user"
                        ? "rounded-tr-sm bg-violet-600 text-white"
                        : "rounded-tl-sm border border-slate-200 bg-white text-slate-700 shadow-sm"
                    }`}
                  >
                    {message.content ? (
                      <p className="whitespace-pre-wrap break-words">
                        {message.content}
                      </p>
                    ) : (
                      <div className="flex items-center gap-2 text-slate-400">
                        <LoaderCircle size={16} className="animate-spin" />
                        <span>Thinking...</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 pl-12 text-xs text-slate-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-500" />
                  Generating response...
                </div>
              )}

              <div ref={bottomRef} />
            </div>
          )}

          {error && (
            <div className="mx-auto mt-5 flex max-w-3xl items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="border-t border-slate-100 bg-white p-4 md:p-6">
          <div className="mx-auto max-w-3xl">
            {/* Selected JD */}
            {jdFile && (
              <div className="mb-3 flex items-center justify-between rounded-xl border border-violet-200 bg-violet-50 px-3 py-2">
                <div className="flex min-w-0 items-center gap-2 text-violet-700">
                  <FileText size={18} className="shrink-0" />

                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold">
                      {jdFile.name}
                    </p>

                    <p className="text-[10px] text-violet-500">
                      Job description attached
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={removeJD}
                  disabled={loading}
                  className="rounded-lg p-1 text-violet-500 hover:bg-violet-100"
                  aria-label="Remove job description"
                >
                  <X size={17} />
                </button>
              </div>
            )}

            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleSend();
              }}
              className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition focus-within:border-violet-300 focus-within:ring-4 focus-within:ring-violet-100"
            >
              {/* Hidden file input */}
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="hidden"
              />

              {/* Attach JD */}
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={loading}
                className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-violet-50 hover:text-violet-600 disabled:opacity-40"
                title="Attach Job Description"
                aria-label="Attach Job Description"
              >
                <Paperclip size={19} />
              </button>

              <textarea
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask anything about the candidate..."
                rows={1}
                className="max-h-32 min-h-12 flex-1 resize-none bg-transparent px-2 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />

              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Send message"
              >
                {loading ? (
                  <LoaderCircle size={19} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] text-slate-400">
                <Paperclip size={12} className="mr-1 inline" />
                Attach JD · PDF or DOCX · Optional
              </p>

              <p className="text-[11px] text-slate-400">
                AI responses may contain mistakes. Verify important information
                against the original resume.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Chats;
