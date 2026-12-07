'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const QUICK_PROMPTS = [
  'Custom transformer quote',
  'UL, CE & RoHS compliance',
  'PPAP & engineering support',
  'Contact sales team',
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Hello! Welcome to Magnova Electronics. Ask me about toroidal transformers, inductors, custom magnetic designs, or engineering services.',
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const sendMessage = async (textToSend) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || loading) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };
    const botId = `b-${Date.now() + 1}`;
    const nextMessages = [...messages, userMsg];

    setMessages([...nextMessages, { id: botId, role: 'assistant', content: '' }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      });

      if (!res.ok || !res.body) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Unable to reach assistant.');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((m) => (m.id === botId ? { ...m, content: accumulated } : m))
        );
      }
    } catch (err) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botId
            ? {
                ...m,
                content:
                  'Sorry, I could not connect right now. Please email Prabhu@magnovaelectronics.com or call +91 9894662748.',
              }
            : m
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <>
      {/* Floating Chat Panel */}
      {open && (
        <div className="cb-panel" role="dialog" aria-label="Magnova AI Assistant">
          <div className="cb-head">
            <div className="cb-head-info">
              <span className="cb-avatar">
                <Icon name="cpu" size={18} className="" />
              </span>
              <div>
                <strong>Magnova Assistant</strong>
                <span className="cb-status">
                  <span className="cb-dot" /> Online · Magnetics &amp; Support
                </span>
              </div>
            </div>
            <div className="cb-head-btns">
              <button
                type="button"
                className="cb-icon-btn"
                title="Clear chat"
                aria-label="Clear chat"
                onClick={() => setMessages([INITIAL_MESSAGE])}
              >
                ↺
              </button>
              <button
                type="button"
                className="cb-icon-btn"
                aria-label="Close chat"
                onClick={() => setOpen(false)}
              >
                <Icon name="x" size={16} className="" />
              </button>
            </div>
          </div>

          <div className="cb-body">
            {messages.map((m) => (
              <div key={m.id} className={`cb-row ${m.role}`}>
                <div className="cb-bubble">
                  {m.content || (loading && m.role === 'assistant' ? 'Thinking…' : '')}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {messages.length === 1 && (
            <div className="cb-chips">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  className="cb-chip"
                  onClick={() => sendMessage(q)}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <form className="cb-form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about transformers, specs, quotes..."
              disabled={loading}
              aria-label="Type your message"
            />
            <button type="submit" disabled={loading || !input.trim()} aria-label="Send">
              <Icon name="right" size={17} className="" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Launcher Button */}
      <button
        type="button"
        className="cb-launcher"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
      >
        <Icon name={open ? 'x' : 'chat'} size={22} className="" />
        {!open && <span className="cb-launcher-txt"></span>}
      </button>

      <style jsx>{`
        .cb-launcher {
          position: fixed;
          right: 20px;
          bottom: 20px;
          z-index: 999;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 18px;
          border-radius: 999px;
          border: 1.5px solid #ffaa5b;
          background: linear-gradient(135deg, #31190b 0%, #c9500a 100%);
          color: #ffffff;
          font-family: inherit;
          font-size: 13.5px;
          font-weight: 700;
          box-shadow: 0 10px 26px rgba(49, 25, 11, 0.32);
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .cb-launcher:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 30px rgba(235, 94, 1, 0.38);
        }

        .cb-panel {
          position: fixed;
          right: 20px;
          bottom: 78px;
          z-index: 1000;
          width: 365px;
          max-width: calc(100vw - 24px);
          height: 490px;
          max-height: calc(100vh - 105px);
          background: #ffffff;
          border: 1.5px solid #e7bfa0;
          border-radius: 18px;
          box-shadow: 0 18px 44px rgba(49, 25, 11, 0.24);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: cbPop 0.22s ease;
        }

        @keyframes cbPop {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .cb-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 15px;
          background: linear-gradient(125deg, #31190b 0%, #632a0d 62%, #d95b0d 100%);
          color: #ffffff;
          border-bottom: 2.5px solid var(--orange, #eb5e01);
        }

        .cb-head-info {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .cb-avatar {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.16);
          border: 1px solid rgba(255, 255, 255, 0.28);
          color: #ffca96;
          display: grid;
          place-items: center;
        }

        .cb-head-info strong {
          display: block;
          font-size: 14.5px;
          line-height: 1.2;
        }

        .cb-status {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          color: #f7dcc4;
        }

        .cb-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ade80;
        }

        .cb-head-btns {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .cb-icon-btn {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          background: rgba(255, 255, 255, 0.12);
          color: #ffffff;
          display: grid;
          place-items: center;
          cursor: pointer;
          font-size: 14px;
        }

        .cb-body {
          flex: 1;
          overflow-y: auto;
          padding: 14px;
          background: #fcf7f2;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .cb-row {
          display: flex;
        }

        .cb-row.user {
          justify-content: flex-end;
        }

        .cb-row.assistant {
          justify-content: flex-start;
        }

        .cb-bubble {
          max-width: 82%;
          padding: 10px 13px;
          border-radius: 14px;
          font-size: 13.3px;
          line-height: 1.5;
          white-space: pre-wrap;
          word-break: break-word;
        }

        .cb-row.assistant .cb-bubble {
          background: #ffffff;
          color: var(--dark, #31190b);
          border: 1px solid #edd3be;
          border-bottom-left-radius: 4px;
        }

        .cb-row.user .cb-bubble {
          background: linear-gradient(180deg, #f27a1a 0%, #c9500a 100%);
          color: #ffffff;
          border-bottom-right-radius: 4px;
        }

        .cb-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding: 8px 12px;
          background: #fcf7f2;
          border-top: 1px solid #f2dfd0;
        }

        .cb-chip {
          padding: 5px 10px;
          border-radius: 999px;
          border: 1px solid #eab992;
          background: #ffffff;
          color: var(--brown, #7a2a0c);
          font-family: inherit;
          font-size: 11.5px;
          font-weight: 700;
          cursor: pointer;
        }

        .cb-chip:hover {
          background: #fff1e6;
          border-color: var(--orange, #eb5e01);
        }

        .cb-form {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 12px;
          background: #ffffff;
          border-top: 1px solid #edd3be;
        }

        .cb-form input {
          flex: 1;
          min-width: 0;
          border: 1.5px solid #e6c6ad;
          border-radius: 10px;
          padding: 9px 11px;
          font-family: inherit;
          font-size: 13px;
          color: var(--dark, #31190b);
          outline: none;
        }

        .cb-form input:focus {
          border-color: var(--orange, #eb5e01);
        }

        .cb-form button {
          flex: 0 0 38px;
          width: 38px;
          height: 38px;
          border-radius: 10px;
          border: 0;
          background: var(--orange, #eb5e01);
          color: #ffffff;
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .cb-form button:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        @media (max-width: 520px) {
          .cb-launcher {
            right: 14px;
            bottom: 14px;
            padding: 11px 14px;
          }

          .cb-panel {
            right: 12px;
            left: 12px;
            bottom: 68px;
            width: auto;
            max-width: none;
            height: 68vh;
          }
        }
      `}</style>
    </>
  );
}