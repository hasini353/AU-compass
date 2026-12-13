import { useState } from 'react';
import { ArrowUp, Mic, Paperclip } from 'lucide-react';
import './ChatComposer.css';

export function ChatComposer() {
  const [query, setQuery] = useState<string>('');

  return (
    <section
      className="chat-composer"
      aria-label="AU Compass conversational composer"
    >
      <label htmlFor="au-compass-composer-input" className="sr-only">
        Ask AU Compass about banking products, services, charges and more
      </label>

      <textarea
        id="au-compass-composer-input"
        className="chat-composer__textarea"
        rows={3}
        placeholder="Ask AU Compass about banking products, services, charges and more..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <div className="chat-composer__toolbar">
        <div className="chat-composer__group">
          <button
            type="button"
            className="chat-composer__action"
            aria-label="Attach document"
          >
            <Paperclip size={16} strokeWidth={1.9} aria-hidden="true" />
            <span>Attach</span>
          </button>
        </div>

        <div className="chat-composer__group">
          <button
            type="button"
            className="chat-composer__action"
            aria-label="Voice input"
          >
            <Mic size={16} strokeWidth={1.9} aria-hidden="true" />
            <span>Voice</span>
          </button>

          <button
            type="button"
            className="chat-composer__send"
            aria-label="Send question"
            title="Send"
          >
            <ArrowUp size={18} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
