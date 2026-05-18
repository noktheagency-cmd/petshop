"use client";

import { useEffect, useMemo, useRef, useState } from "react";

function createMessage(role, text) {
  return {
    id: crypto.randomUUID(),
    role,
    text
  };
}

const starter = [
  createMessage(
    "bot",
    "Salam. Mən sənə it, pişik, quş və balıq yemləri barədə kömək edə bilərəm. İstəsən növ, qiymət, premium seçim və ya bala heyvan üçün məhsul soruş."
  )
];

export default function ProductAdvisorChat() {
  const [open, setOpen] = useState(true);
  const [messages, setMessages] = useState(starter);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [size, setSize] = useState({ width: 380, height: 560 });
  const [resizing, setResizing] = useState(false);
  const messagesRef = useRef(null);
  const resizeRef = useRef(null);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (!resizing) {
      return undefined;
    }

    function handleMove(event) {
      if (!resizeRef.current) {
        return;
      }

      const bounds = resizeRef.current.getBoundingClientRect();
      const nextWidth = Math.max(320, Math.min(520, bounds.right - event.clientX));
      const nextHeight = Math.max(420, Math.min(720, bounds.bottom - event.clientY));
      setSize({ width: nextWidth, height: nextHeight });
    }

    function stop() {
      setResizing(false);
    }

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", stop);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", stop);
    };
  }, [resizing]);

  const quickQuestions = useMemo(
    () => [
      "Hansı yem növləri var?",
      "Bala pişik üçün ən yaxşı yem hansıdır?",
      "20 AZN-dən ucuz it yemi var?"
    ],
    []
  );

  async function submitQuestion(questionText) {
    const value = (questionText || input).trim();

    if (!value || loading) {
      return;
    }

    const userMessage = createMessage("user", value);
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/product-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: value,
          history: nextMessages.slice(-8).map((item) => ({
            role: item.role,
            text: item.text
          }))
        })
      });

      const payload = await response.json();
      setMessages((current) => [...current, createMessage("bot", payload.reply)]);
    } catch {
      setMessages((current) => [
        ...current,
        createMessage("bot", "Hazırda cavab almaq mümkün olmadı. Bir daha yoxlayaq.")
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chatbot-shell">
      {open ? (
        <div
          className="chatbot-panel"
          ref={resizeRef}
          style={{ width: `${size.width}px`, height: `${size.height}px` }}
        >
          <button
            type="button"
            className="chatbot-resize-handle"
            onMouseDown={() => setResizing(true)}
            aria-label="Ölçünü dəyiş"
          />

          <div className="chatbot-head">
            <div>
              <strong>Pet shop köməkçisi</strong>
              <p>Məhsullar və ümumi qidalanma ilə bağlı soruş.</p>
            </div>
            <button type="button" className="chatbot-minimize" onClick={() => setOpen(false)}>
              -
            </button>
          </div>

          <div className="chatbot-quick">
            {quickQuestions.map((question) => (
              <button key={question} type="button" onClick={() => submitQuestion(question)}>
                {question}
              </button>
            ))}
          </div>

          <div className="chatbot-messages" ref={messagesRef}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`chatbot-message ${message.role === "user" ? "is-user" : "is-bot"}`}
              >
                {message.text}
              </div>
            ))}
            {loading ? <div className="chatbot-message is-bot">Yazıram...</div> : null}
          </div>

          <div className="chatbot-input-row">
            <textarea
              rows="2"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Məsələn: Bala pişik üçün premium yem məsləhət gör"
            />
            <button type="button" className="primary-btn" onClick={() => submitQuestion()}>
              Göndər
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className="chatbot-fab" onClick={() => setOpen(true)}>
          Çatı aç
        </button>
      )}
    </div>
  );
}
