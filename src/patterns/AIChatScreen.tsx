"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, Sparkles } from "lucide-react";
import { Text } from "@/components/Text";
import { cn } from "@/lib/cn";

type Message = { id: number; role: "user" | "assistant"; text: string };

const initialMessages: Message[] = [
  { id: 1, role: "assistant", text: "Hi Mara — I'm Atlas. What are we working on today?" },
  { id: 2, role: "user", text: "Help me name a calm, fast design system." },
  {
    id: 3,
    role: "assistant",
    text: "How about “Monospace”? It nods to clarity and structure, and the wordmark can lean on a mono typeface for character.",
  },
];

const suggestions = ["Summarize this thread", "Draft a release note", "Suggest 3 names"];

/**
 * AI Chat Screen — a calm conversation with an assistant.
 *
 * Bubbles animate in gently, a three-dot indicator stands in while the
 * assistant "thinks", and the composer grows from a single line. Reply
 * suggestions lower the cost of the next message. All motion respects the
 * user's reduced-motion preference.
 */
export function AIChatScreen() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const send = (text: string) => {
    const value = text.trim();
    if (!value || thinking) return;
    const userMessage: Message = { id: Date.now(), role: "user", text: value };
    setMessages((prev) => [...prev, userMessage]);
    setDraft("");
    setThinking(true);
    window.setTimeout(() => {
      setThinking(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          text: "Good call. I'll keep the tone friendly and the layout roomy — clarity first, decoration never.",
        },
      ]);
    }, 1400);
  };

  return (
    <div className="flex h-full flex-col bg-bg">
      <header className="flex items-center gap-sm border-b border-border px-md py-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-subtle">
          <Sparkles width={18} height={18} strokeWidth={1.75} className="text-accent" aria-hidden />
        </span>
        <div className="flex flex-col">
          <Text variant="body" weight="semibold" className="text-[0.9375rem]">
            Atlas
          </Text>
          <Text variant="caption" tone="success">
            ● Online
          </Text>
        </div>
      </header>

      <div ref={scrollRef} className="scrollbar-calm flex-1 space-y-sm overflow-y-auto p-md">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "max-w-[80%] px-md py-2.5 text-[0.9375rem] leading-relaxed",
                message.role === "user"
                  ? "rounded-[var(--radius-lg)] rounded-br-sm bg-accent text-accent-contrast"
                  : "rounded-[var(--radius-lg)] rounded-bl-sm bg-surface text-text shadow-xs",
              )}
            >
              {message.text}
            </div>
          </motion.div>
        ))}

        <AnimatePresence>
          {thinking && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex justify-start"
            >
              <div className="flex items-center gap-1.5 rounded-[var(--radius-lg)] rounded-bl-sm bg-surface px-md py-3 shadow-xs">
                {[0, 1, 2].map((dot) => (
                  <motion.span
                    key={dot}
                    className="h-1.5 w-1.5 rounded-full bg-subtle"
                    animate={reduceMotion ? undefined : { opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: dot * 0.18 }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Suggestions */}
      <div className="flex gap-xs overflow-x-auto px-md pb-xs scrollbar-calm">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => send(suggestion)}
            className="shrink-0 rounded-full border border-border bg-surface px-sm py-1.5 font-sans text-[0.8125rem] text-muted transition-colors hover:border-border-strong hover:text-text"
          >
            {suggestion}
          </button>
        ))}
      </div>

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
        className="flex items-end gap-sm border-t border-border p-md"
      >
        <div className="flex flex-1 items-center rounded-xl bg-surface-2 px-md ring-1 ring-inset ring-border focus-within:bg-surface focus-within:ring-2 focus-within:ring-accent">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Message Atlas…"
            aria-label="Message"
            className="h-11 flex-1 bg-transparent font-sans text-text outline-none placeholder:text-subtle"
          />
        </div>
        <button
          type="submit"
          disabled={!draft.trim() || thinking}
          aria-label="Send message"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-contrast transition-[transform,opacity] duration-[var(--motion-fast)] active:scale-95 disabled:opacity-40"
        >
          <ArrowUp width={20} height={20} strokeWidth={2} aria-hidden />
        </button>
      </form>
    </div>
  );
}
