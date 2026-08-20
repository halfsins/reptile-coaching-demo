'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';

const suggestions = [
  {
    title: 'Pricing',
    question: 'How much does a coaching session cost?',
    icon: '$',
  },
  {
    title: 'Who do you coach?',
    question: 'What ranks and roles do you coach?',
    icon: '◈',
  },
  {
    title: 'How it works',
    question: 'What happens during a coaching session?',
    icon: '→',
  },
  {
    title: 'Availability',
    question: 'When are coaching sessions available?',
    icon: '◷',
  },
];

export default function Chat() {
  const [input, setInput] = useState('');

  const { messages, sendMessage } = useChat();

  const hasMessages = messages.length > 0;

  const submitMessage = (text?: string) => {
    const message = text ?? input;

    if (!message.trim()) return;

    sendMessage({ text: message });
    setInput('');
  };

  const handleInputChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const textarea = event.currentTarget;

    // Reset height so the textarea can shrink when text is deleted
    textarea.style.height = 'auto';

    const maxHeight = 160;

    if (textarea.scrollHeight > maxHeight) {
      textarea.style.height = `${maxHeight}px`;
      textarea.style.overflowY = 'auto';
    } else {
      textarea.style.height = `${textarea.scrollHeight}px`;
      textarea.style.overflowY = 'hidden';
    }

    setInput(textarea.value);
  };

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col">

        {/* Header */}
        <header className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sm font-bold text-black shadow-lg">
              C
            </div>

            <div>
              <h1 className="text-sm font-semibold tracking-tight">
                Coach Alex
              </h1>

              <p className="text-xs text-zinc-500">
                League of Legends Coaching
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

            <span className="text-xs text-zinc-400">
              Available
            </span>
          </div>
        </header>

        {/* Main */}
        <section className="flex flex-1 flex-col">

          {!hasMessages ? (
            /* Empty State */
            <div className="flex flex-1 flex-col items-center justify-center px-5 py-12">

              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04] overflow-hidden">
                <img
                  src="/league-icon.png"
                  alt="League of Legends"
                  className="h-9 w-9 object-contain"
                />
              </div>

              <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                Coaching Assistant
              </p>

              <h2 className="max-w-xl text-center text-3xl font-semibold tracking-tight sm:text-4xl">
                Have a question about coaching?
              </h2>

              <p className="mt-4 max-w-lg text-center text-sm leading-6 text-zinc-500">
                Ask about pricing, ranks, sessions, availability,
                or anything else you’d like to know before booking.
              </p>

              {/* Suggested Questions */}
              <div className="mt-9 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion.title}
                    onClick={() => submitMessage(suggestion.question)}
                    className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 text-left transition-all hover:border-white/[0.15] hover:bg-white/[0.05]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-sm text-zinc-400 transition group-hover:bg-white/[0.1] group-hover:text-white">
                      {suggestion.icon}
                    </span>

                    <span>
                      <span className="block text-sm font-medium text-zinc-200">
                        {suggestion.title}
                      </span>

                      <span className="mt-0.5 block text-xs text-zinc-500">
                        {suggestion.question}
                      </span>
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-8 text-center text-[11px] text-zinc-600">
                Answers are based on the coach&apos;s provided information.
              </p>
            </div>
          ) : (
            /* Chat */
            <div className="flex-1 overflow-y-auto px-5 py-8 sm:px-8">
              <div className="mx-auto flex max-w-3xl flex-col gap-7">

                {messages.map((message) => {
                  const isUser = message.role === 'user';

                  return (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${
                        isUser ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {!isUser && (
                        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-black">
                          C
                        </div>
                      )}

                      <div
                        className={`max-w-[85%] ${
                          isUser
                            ? 'rounded-2xl rounded-br-md bg-white px-4 py-3 text-black'
                            : 'pt-1 text-zinc-300'
                        }`}
                      >
                        {message.parts.map((part, index) => {
                          if (part.type !== 'text') return null;

                          return (
                            <div
                              key={`${message.id}-${index}`}
                              className="whitespace-pre-wrap text-sm leading-7"
                            >
                              {part.text}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-white/[0.07] px-5 py-5 sm:px-8">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                submitMessage();
              }}
              className="mx-auto max-w-3xl"
            >
              <div className="relative rounded-2xl border border-white/[0.1] bg-white/[0.04] transition focus-within:border-white/[0.2] focus-within:bg-white/[0.055]">

                <textarea
                  value={input}
                  onChange={handleInputChange}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.shiftKey) {
                      event.preventDefault();
                      submitMessage();
                    }
                  }}
                  placeholder="Ask about coaching..."
                  rows={1}
                  className="
                    min-h-[58px]
                    max-h-[160px]
                    w-full
                    resize-none
                    overflow-y-hidden
                    bg-transparent
                    px-4
                    py-4
                    pr-16
                    text-sm
                    text-white
                    outline-none
                    placeholder:text-zinc-600

                    scrollbar-thin
                    scrollbar-track-transparent
                    scrollbar-thumb-zinc-700
                    hover:scrollbar-thumb-zinc-600

                    [&::-webkit-scrollbar]:w-1.5
                    [&::-webkit-scrollbar-track]:bg-transparent
                    [&::-webkit-scrollbar-thumb]:rounded-full
                    [&::-webkit-scrollbar-thumb]:bg-zinc-700
                    [&::-webkit-scrollbar-thumb:hover]:bg-zinc-600
                  "
                />

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="absolute bottom-2.5 right-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:bg-white/[0.08] disabled:text-zinc-600"
                >
                  ↑
                </button>
              </div>

              {/* Input Hint */}
              <div className="mt-2 flex items-center justify-between px-1">
                <span className="text-[11px] text-zinc-600">
                  Ask anything about the coaching program
                </span>

                <span className="hidden text-[11px] text-zinc-700 sm:block">
                  Enter to send · Shift + Enter for new line
                </span>
              </div>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/[0.05] px-5 py-3 text-center sm:px-8">
          <p className="text-[10px] text-zinc-700">
            Coaching information is provided by the coach. For questions
            not covered here, contact the coach directly.
          </p>
        </footer>

      </div>
    </main>
  );
}